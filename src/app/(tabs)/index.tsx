import { useUser } from '@clerk/expo';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import { usePostHog } from 'posthog-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Image } from '@/components/image';
import { PlanItem } from '@/components/plan-item';
import { images } from '@/constants/images';
import { languages } from '@/data/languages';
import { progress } from '@/data/progress';
import { getHomeLearning } from '@/lib/learning';
import { useLanguageStore } from '@/store/language-store';
import { colors } from '@/theme';

export default function Home() {
  const { user } = useUser();
  const posthog = usePostHog();
  const selectedLanguage = useLanguageStore((state) => state.selectedLanguage);
  const language = languages.find(({ code }) => code === selectedLanguage);

  // The root layout opens the language selection when there is no language.
  if (!language) {
    return null;
  }

  const { currentUnit, todayLesson, isTodayLessonDone, todayXp } = getHomeLearning(language.code);
  const conversation = todayLesson?.activities.find((activity) => activity.type === 'conversation');
  const goalPercent = Math.min(100, (todayXp / progress.dailyGoalXp) * 100);
  // Users who signed up with only an email have no name.
  const name = user?.firstName ?? user?.username;

  return (
    // SafeAreaView does not support className. The tab bar covers the bottom edge.
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={{ flex: 1, backgroundColor: colors.background }}
    >
      <StatusBar style="dark" />

      {/* The bottom padding includes the 28px that the tab bar overlaps. */}
      <ScrollView
        contentContainerClassName="w-full max-w-[480px] self-center px-4.5 pb-12"
        showsVerticalScrollIndicator={false}
      >
        <View className="mt-3 h-11 flex-row items-center pr-1">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Learning ${language.name}. Change language`}
            className="ml-1 size-8.5 overflow-hidden rounded-full border border-border active:opacity-60"
            hitSlop={6}
            onPress={() => router.push('/language-selection')}
          >
            <Image
              source={language.flag}
              className="size-full"
              contentFit="cover"
              // The stars of the Chinese flag are on the left, so a centered crop would cut them off.
              contentPosition={language.code === 'zh' ? 'left' : 'center'}
            />
          </Pressable>
          <Text
            numberOfLines={1}
            className="ml-3 mr-3 flex-1 font-poppins-semibold text-h4 text-text-primary"
          >
            {language.greeting}
            {name ? `, ${name}` : ''}! 👋
          </Text>

          <View
            accessible
            accessibilityLabel={`${progress.streakDays} day streak`}
            className="flex-row items-center gap-1"
          >
            <Image source={images.streakFire} className="size-9" contentFit="contain" />
            <Text className="h4 text-text-secondary">{progress.streakDays}</Text>
          </View>
          <View className="ml-5">
            <SymbolView
              name={{ ios: 'bell', android: 'notifications', web: 'notifications' }}
              size={24}
              tintColor={colors.textPrimary}
            />
          </View>
        </View>

        <View className="mt-5 h-30 overflow-hidden rounded-[18px] bg-goal px-5 pt-3.5">
          <Text className="font-poppins-medium text-body-medium text-text-primary">Daily goal</Text>
          <View className="mt-1 flex-row items-baseline gap-1.5">
            <Text className="font-poppins-bold text-[26px] leading-9 text-text-primary">
              {todayXp}
            </Text>
            <Text className="body-medium text-text-secondary">/ {progress.dailyGoalXp} XP</Text>
          </View>
          <View
            accessibilityRole="progressbar"
            accessibilityLabel="Daily goal"
            aria-valuemin={0}
            aria-valuemax={progress.dailyGoalXp}
            aria-valuenow={todayXp}
            className="mt-3 h-2 w-[64%] overflow-hidden rounded-full bg-goal-track"
          >
            <View className="h-full rounded-full bg-goal-fill" style={{ width: `${goalPercent}%` }} />
          </View>
          <Image source={images.treasure} className="absolute right-2 top-2 size-28" />
        </View>

        <View className="mt-5.5 h-42 overflow-hidden rounded-[18px] bg-lingua-deep-purple px-5 pt-4.5">
          <Image
            source={images.lessonCardBackground}
            className="absolute inset-0"
            contentFit="cover"
            contentPosition="right"
          />
          <Image source={images.palace} className="absolute -right-9 top-0 size-50" />

          <Text className="body-medium text-white">Continue learning</Text>
          <Text className="h2 mt-0.5 text-white">{language.name}</Text>
          <Text className="body-medium mt-0.5 text-white">
            {currentUnit ? `${currentUnit.level} • Unit ${currentUnit.order}` : 'Lessons coming soon'}
          </Text>
          <Pressable
            accessibilityRole="button"
            className="mt-2.5 h-9.5 items-center justify-center self-start rounded-xl bg-white px-4.5 active:opacity-85"
            hitSlop={4}
            onPress={() => {
              posthog?.capture('continue_learning_tapped', { language: language.code });
              router.push('/learn');
            }}
          >
            <Text className="font-poppins-medium text-body-medium text-lingua-deep-purple">
              {currentUnit ? 'Continue' : 'Explore'}
            </Text>
          </Pressable>
        </View>

        <View className="mb-2 mt-6 flex-row items-center justify-between px-0.5">
          <Text className="font-poppins-semibold text-h4 text-text-primary">Today’s plan</Text>
          <Pressable
            accessibilityRole="button"
            className="active:opacity-60"
            hitSlop={12}
            onPress={() => router.push('/learn')}
          >
            <Text className="h4 text-lingua-deep-purple">View all</Text>
          </Pressable>
        </View>

        {todayLesson ? (
          <>
            <PlanItem
              title="Lesson"
              subtitle={todayLesson.title}
              icon={
                <SymbolView
                  name={{ ios: 'book.fill', android: 'menu_book', web: 'menu_book' }}
                  size={22}
                  tintColor={colors.background}
                />
              }
              iconClassName="bg-plan-purple"
              isDone={isTodayLessonDone}
              onPress={() => {
                posthog?.capture('plan_item_tapped', { item: 'lesson', language: language.code });
                router.push('/learn');
              }}
            />
            <PlanItem
              title="AI Conversation"
              subtitle={conversation?.scenario ?? todayLesson.goal}
              icon={
                <SymbolView
                  name={{ ios: 'headphones', android: 'headphones', web: 'headphones' }}
                  size={22}
                  tintColor={colors.background}
                />
              }
              iconClassName="bg-plan-purple"
              onPress={() => {
                posthog?.capture('plan_item_tapped', {
                  item: 'ai_conversation',
                  language: language.code,
                });
                router.push('/chat');
              }}
            />
            <PlanItem
              title="New words"
              subtitle={`${todayLesson.vocabulary.length} words`}
              icon={<Image source={images.ghost} className="size-6" />}
              iconClassName="bg-plan-red"
              onPress={() => {
                posthog?.capture('plan_item_tapped', { item: 'new_words', language: language.code });
                router.push('/learn');
              }}
            />
          </>
        ) : (
          <Text className="body-medium px-0.5 py-6 text-text-secondary">
            We are still preparing {language.name} lessons. Check back soon!
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
