import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import { ActivityIndicator, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CallButton } from '@/components/call-button';
import { Image } from '@/components/image';
import { images } from '@/constants/images';
import { languages } from '@/data/languages';
import { lessons } from '@/data/lessons';
import { useLessonCall } from '@/hooks/use-lesson-call';
import { getLessonUnit } from '@/lib/learning';
import { StreamCallSession } from '@/lib/stream';
import { useLanguageStore } from '@/store/language-store';
import { colors } from '@/theme';
import type { AgentStatus, CallStatus } from '@/types/call';

// Sample feedback, until the AI teacher rates the student.
const feedback = [
  { skill: 'Berbicara', rating: 'Luar biasa', ratingClassName: 'text-lesson-done' },
  { skill: 'Pelafalan', rating: 'Hebat', ratingClassName: 'text-lingua-blue' },
  { skill: 'Tata bahasa', rating: 'Baik', ratingClassName: 'text-lingua-deep-purple' },
];

/** The line below the title. The teacher has to be there too before the lesson is online. */
function getConnection(status: CallStatus, agentStatus: AgentStatus) {
  if (status === 'joined' && agentStatus === 'connected') {
    return { label: 'Terhubung', dotClassName: 'bg-lesson-done', textClassName: 'text-lesson-done' };
  }
  if (status === 'error' || agentStatus === 'failed') {
    return { label: 'Tidak terhubung', dotClassName: 'bg-call-end', textClassName: 'text-call-end' };
  }
  if (status === 'ended') {
    return { label: 'Panggilan berakhir', dotClassName: 'bg-border', textClassName: 'text-text-secondary' };
  }
  return {
    label: status === 'reconnecting' ? 'Menghubungkan kembali…' : 'Menghubungkan…',
    dotClassName: 'bg-warning',
    textClassName: 'text-warning',
  };
}

const AGENT_ERROR = 'Gurumu tidak ada dalam panggilan. Silakan coba lagi.';

/** Goes back to the lesson list, also when the lesson was opened by its link. */
function leaveLesson() {
  router.dismissTo('/learn');
}

export default function AudioLesson() {
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>();
  const selectedLanguage = useLanguageStore((state) => state.selectedLanguage);
  const lesson = lessons.find(({ id }) => id === lessonId);
  const unit = getLessonUnit(lesson);
  const language = languages.find(({ code }) => code === unit?.languageCode);

  const isAvailable = Boolean(lesson) && language?.code === selectedLanguage;
  const {
    call,
    status,
    agentStatus,
    isTalking,
    captions,
    errorMessage,
    start,
    startTalking,
    stopTalking,
    end,
  } = useLessonCall(isAvailable ? lessonId : undefined, selectedLanguage);

  // The lesson does not exist, or the user switched to another language.
  if (!lesson || !unit || !language || language.code !== selectedLanguage) {
    return <Redirect href="/learn" />;
  }

  const isCallOpen = status !== 'ended' && status !== 'error' && agentStatus !== 'failed';
  const canTalk = status === 'joined' && agentStatus === 'connected';
  const isConnecting = isCallOpen && !canTalk;
  const connection = getConnection(status, agentStatus);
  const message = errorMessage ?? (agentStatus === 'failed' ? AGENT_ERROR : null);

  const conversation = lesson.activities.find((activity) => activity.type === 'conversation');

  /** The call can still be open when only the teacher did not come. */
  async function startAgain() {
    if (agentStatus === 'failed') {
      await end();
    }
    await start();
  }

  return (
    // SafeAreaView does not support className. The tab bar covers the bottom edge.
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={{ flex: 1, backgroundColor: colors.background }}
    >
      <StatusBar style="dark" />
      <StreamCallSession call={call} />

      <View className="w-full max-w-[480px] flex-row items-center self-center px-4 pb-2 pt-3">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Kembali ke daftar pelajaran"
          className="size-9 items-center justify-center active:opacity-60"
          hitSlop={8}
          onPress={leaveLesson}
        >
          <SymbolView
            name={{ ios: 'chevron.left', android: 'arrow_back_ios_new', web: 'arrow_back_ios_new' }}
            size={Platform.OS === 'ios' ? 20 : 22}
            weight="semibold"
            tintColor={colors.textPrimary}
          />
        </Pressable>

        <Text
          numberOfLines={1}
          className="flex-1 text-center font-poppins-semibold text-h4 text-text-primary"
        >
          Guru AI
        </Text>

        {isCallOpen ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Akhiri panggilan"
            className="size-9 items-center justify-center rounded-full bg-call-end active:opacity-60"
            hitSlop={8}
            onPress={end}
          >
            <SymbolView
              name={{ ios: 'phone.down.fill', android: 'call_end', web: 'call_end' }}
              size={18}
              tintColor={colors.background}
            />
          </Pressable>
        ) : (
          // As wide as the button, so the title stays in the middle.
          <View className="size-9" />
        )}
      </View>

      <View className="w-full max-w-[480px] flex-row items-center gap-1.5 self-center px-4 pb-3">
        <View className={`size-2.5 rounded-full ${connection.dotClassName}`} />
        <Text
          numberOfLines={1}
          aria-live="polite"
          className={`font-poppins-medium text-body-small ${connection.textClassName}`}
        >
          {connection.label}
        </Text>
      </View>

      {/* The bottom padding includes the 28px that the tab bar overlaps. */}
      <ScrollView
        contentContainerClassName="w-full max-w-[480px] self-center pb-12"
        showsVerticalScrollIndicator={false}
        // Scrolling would take the finger away from the button while the student holds it.
        scrollEnabled={!isTalking}
      >
        <View className="mx-4 aspect-[5/6] overflow-hidden rounded-3xl bg-call-scene">
          {/* Wider than the card, because the picture has empty space around the teacher. */}
          <Image
            source={images.mascotWelcome}
            className={`absolute -left-[2%] -top-[2%] aspect-square w-[104%] ${
              isConnecting ? 'opacity-50' : ''
            }`}
            contentFit="contain"
          />

          {/* Long captions grow up over the picture, so the button below stays under the finger. */}
          <View className="absolute inset-x-3 bottom-3 gap-2">
            {message ? (
              <View className="rounded-2xl bg-background px-4 py-2.5">
                <Text role="alert" className="body-small text-center text-call-end">
                  {message}
                </Text>
              </View>
            ) : (
              captions.student && (
                <View className="max-w-[85%] self-end rounded-2xl bg-lingua-deep-purple px-4 py-2.5">
                  <Text className="font-poppins-medium text-body-small text-white">
                    {captions.student}
                  </Text>
                </View>
              )
            )}
            <View className="call-bubble">
              {isConnecting ? (
                <View className="flex-row items-center gap-3">
                  <ActivityIndicator size="small" color={colors.linguaDeepPurple} />
                  <View className="flex-1">
                    <Text className="font-poppins-semibold text-body-medium text-text-primary">
                      Menghubungkan…
                    </Text>
                    <Text className="body-small text-text-secondary">Menyiapkan pelajaranmu</Text>
                  </View>
                </View>
              ) : (
                <>
                  <Text className="font-poppins-medium text-body-medium text-text-primary">
                    {captions.teacher ?? lesson.aiTeacher.openingLine}
                  </Text>
                  {canTalk && (
                    <Text className="body-small mt-1 text-text-secondary">
                      Tahan tombol mikrofon untuk menjawab 🎙️
                    </Text>
                  )}
                </>
              )}
            </View>
          </View>
        </View>

        <View className="items-center pb-5 pt-3">
          {/* The keys keep these two buttons apart. Otherwise letting go of the first could press the second. */}
          {isCallOpen ? (
            <CallButton
              key="talk"
              label={isConnecting ? 'Menyiapkan…' : isTalking ? 'Mendengarkan…' : 'Tahan untuk berbicara'}
              isLoading={isConnecting}
              icon={{ ios: 'mic.fill', android: 'mic', web: 'mic' }}
              tone="talk"
              isActive={isTalking}
              onPressIn={startTalking}
              onPressOut={stopTalking}
              // A screen reader cannot hold a button, so there it switches on and off.
              accessibilityHint="Mulai berbicara. Aktifkan lagi setelah selesai."
              accessibilityActions={[{ name: 'activate' }]}
              onAccessibilityAction={isTalking ? stopTalking : startTalking}
            />
          ) : (
            <CallButton
              key="start"
              label={status === 'error' ? 'Coba Lagi' : 'Mulai Panggilan'}
              icon={{ ios: 'phone.fill', android: 'call', web: 'call' }}
              tone="start"
              onPress={startAgain}
            />
          )}
        </View>

        <View className="px-4 pb-6">
          <View className="outline-card min-h-24 flex-row items-center py-4">
            {feedback.map(({ skill, rating, ratingClassName }, index) => (
              <View
                key={skill}
                className={`grow gap-2 px-4 py-1 ${index > 0 ? 'border-l border-border' : ''}`}
              >
                <Text
                  maxFontSizeMultiplier={1.2}
                  className="font-poppins-medium text-body-small text-text-primary"
                >
                  {skill}
                </Text>
                <Text
                  maxFontSizeMultiplier={1.2}
                  className={`font-poppins-medium text-body-small ${ratingClassName}`}
                >
                  {rating}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View className="px-5">
          <Text className="h3 text-text-primary">{lesson.title}</Text>
          <Text className="body-small mt-0.5 text-text-secondary">
            {language.name} • {unit.level} • {lesson.durationMinutes} menit • {lesson.xp} XP
          </Text>

          <Text className="h4 mt-5 text-text-primary">Tujuan</Text>
          <Text className="body-medium mt-1 text-text-secondary">{lesson.goal}</Text>

          {conversation && (
            <>
              <Text className="h4 mt-5 text-text-primary">Berlatih dengan gurumu</Text>
              <Text className="body-medium mt-1 text-text-secondary">{conversation.scenario}</Text>
            </>
          )}

          <Text className="h4 mt-5 text-text-primary">Frasa</Text>
          <View className="mt-2 gap-2.5">
            {lesson.phrases.map((phrase) => (
              <View key={phrase.id} className="rounded-2xl bg-surface px-4 py-3">
                <Text className="font-poppins-medium text-body-medium text-text-primary">
                  {phrase.text}
                </Text>
                {phrase.pronunciation && (
                  <Text className="body-small text-lingua-deep-purple">{phrase.pronunciation}</Text>
                )}
                <Text className="body-small text-text-secondary">{phrase.translation}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
