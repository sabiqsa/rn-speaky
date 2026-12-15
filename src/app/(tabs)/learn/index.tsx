import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Image } from '@/components/image';
import { LessonCard } from '@/components/lesson-card';
import { images } from '@/constants/images';
import {
  getCurrentLesson,
  getLanguageLessons,
  getLessonUnit,
  isLessonCompleted,
} from '@/lib/learning';
import { useLanguageStore } from '@/store/language-store';
import { colors } from '@/theme';

const tabs = ['Pelajaran', 'Latihan'] as const;

export default function Learn() {
  const insets = useSafeAreaInsets();
  const selectedLanguage = useLanguageStore((state) => state.selectedLanguage);
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>('Pelajaran');
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);

  // The root layout opens the language selection when there is no language.
  if (!selectedLanguage) {
    return null;
  }

  const lessons = getLanguageLessons(selectedLanguage);
  // Falls back to the current lesson at first, and after the language changes.
  const selectedLesson =
    lessons.find(({ id }) => id === selectedLessonId) ?? getCurrentLesson(lessons);
  const unit = getLessonUnit(selectedLesson);
  const completedCount = lessons.filter(({ id }) => isLessonCompleted(id)).length;

  return (
    <View className="flex-1 bg-background">
      <StatusBar style="dark" />

      {/* The bottom padding includes the 28px that the tab bar overlaps. */}
      <ScrollView
        contentContainerClassName="w-full max-w-[480px] self-center pb-12"
        showsVerticalScrollIndicator={false}
      >
        {/* Same proportions as the picture, so nothing is cropped. */}
        <View className="aspect-[1170/1146] w-full">
          <Image source={images.cafeScene} className="absolute inset-0" contentFit="cover" />

          <View className="flex-row items-start px-4.5" style={{ paddingTop: insets.top + 16 }}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Kembali ke Beranda"
              className="-ml-2 mt-1 size-9 items-center justify-center active:opacity-60"
              hitSlop={8}
              onPress={() => router.navigate('/')}
            >
              <SymbolView
                name={{ ios: 'chevron.left', android: 'arrow_back_ios_new', web: 'arrow_back_ios_new' }}
                size={Platform.OS === 'ios' ? 20 : 22}
                weight="semibold"
                tintColor={colors.textPrimary}
              />
            </Pressable>

            <View className="ml-3 mr-3 flex-1 gap-0.5">
              <Text numberOfLines={1} className="font-poppins-semibold text-lg text-text-primary">
                {unit?.title}
              </Text>
              <Text className="body-medium text-text-secondary">
                Unit {unit?.order} • {completedCount} / {lessons.length} pelajaran
              </Text>
            </View>

            <Image source={images.bookmark} className="mt-0.5 h-7 w-6" contentFit="contain" />
          </View>
        </View>

        <View role="tablist" className="lesson-tabs mx-3 -mt-14">
          {tabs.map((tab) => {
            const isActive = tab === activeTab;

            return (
              <Pressable
                key={tab}
                role="tab"
                aria-selected={isActive}
                className={`flex-1 ${isActive ? 'lesson-tabs__active' : 'active:opacity-60'}`}
                onPress={() => setActiveTab(tab)}
              >
                {/* Clips the line to the rounded corners. On the Pressable it would also clip the shadow. */}
                <View className="flex-1 items-center justify-center overflow-hidden rounded-2xl">
                  <Text
                    className={`h4 ${isActive ? 'text-lingua-deep-purple' : 'text-text-secondary'}`}
                  >
                    {tab}
                  </Text>
                  {isActive && (
                    <View className="absolute inset-x-0 bottom-0 h-[3px] bg-lingua-deep-purple" />
                  )}
                </View>
              </Pressable>
            );
          })}
        </View>

        {activeTab === 'Pelajaran' ? (
          <View className="mt-5 gap-2.5 px-4.5">
            {lessons.map((lesson, index) => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                number={index + 1}
                isCompleted={isLessonCompleted(lesson.id)}
                isSelected={lesson.id === selectedLesson?.id}
                onPress={() => {
                  setSelectedLessonId(lesson.id);
                  // Not push: a double tap would open the lesson twice, with two teachers talking at once.
                  router.navigate({
                    pathname: '/learn/[lessonId]',
                    params: { lessonId: lesson.id },
                  });
                }}
              />
            ))}
          </View>
        ) : (
          <Text className="body-medium px-4.5 py-10 text-center text-text-secondary">
            Latihan segera hadir. Pilih pelajaran untuk terus belajar!
          </Text>
        )}
      </ScrollView>
    </View>
  );
}
