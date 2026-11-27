import { useLayoutEffect, useRef, useState } from 'react';
import { Animated, Dimensions, PanResponder, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { SvgXml } from 'react-native-svg';
import BottomTabs from '../src/components/BottomTabs';
import Text from '../src/components/Text';
import Button from '../src/components/Button';
import {
  svgAngularRibbon,
  svgBase,
  svgDiskFrontWeave,
  svgForegroundOrbit,
  svgGeometricAccents,
  svgRearOrbits,
  svgVioletDisk,
} from '../assets/figma/illustrations';
import { artworkLayerStyle, colors, screenStyles } from '../src/styles';

const directions = [
  {
    id: 'graphic-design',
    title: 'Графический дизайн',
    category: 'ВИЗУАЛЬНАЯ КОММУНИКАЦИЯ',
    description: 'Айдентика, типографика и цифровые интерфейсы: превращай идеи в цельные визуальные системы.',
    skills: ['Айдентика', 'Типографика', 'Digital'],
    poster: 'DESIGN IS A\nWAY OF SEEING',
  },
  {
    id: 'film-directing',
    title: 'Режиссура кино',
    category: 'КИНО И МЕДИА',
    description: 'Придумывай истории для экрана и собирай их вместе с командой: от сценария до монтажа.',
    skills: ['Сценарий', 'Съёмка', 'Монтаж'],
    poster: 'TELL A STORY\nTHAT MOVES',
  },
  {
    id: 'sound-design',
    title: 'Саунд-дизайн',
    category: 'ЗВУК И МУЗЫКА',
    description: 'Создавай звуковые миры для кино, игр и пространства — от записи до финального микса.',
    skills: ['Запись', 'Музыка', 'Звук'],
    poster: 'SHAPE THE\nSOUND AROUND',
  },
  {
    id: 'animation',
    title: 'Анимация и motion',
    category: 'АНИМАЦИЯ И ГРАФИКА',
    description: 'Оживляй персонажей, графику и идеи с помощью движения, ритма и цифровых инструментов.',
    skills: ['Персонажи', 'Motion', '3D'],
    poster: 'GIVE IDEAS\nA NEW MOTION',
  },
  {
    id: 'photography',
    title: 'Фотография',
    category: 'ФОТО И ИЗОБРАЖЕНИЕ',
    description: 'Работай со светом и композицией, чтобы рассказывать истории одним кадром или серией.',
    skills: ['Свет', 'Композиция', 'Серия'],
    poster: 'FIND YOUR\nPOINT OF VIEW',
  },
  {
    id: 'scenography',
    title: 'Сценография',
    category: 'СЦЕНА И ПРОСТРАНСТВО',
    description: 'Проектируй декорации, атмосферу и визуальную среду для спектаклей и событий.',
    skills: ['Пространство', 'Эскиз', 'Образ'],
    poster: 'MAKE SPACE\nFOR A STORY',
  },
];

const SWIPE_DISTANCE = 105;
const SWIPE_VELOCITY = 0.65;
const styles = screenStyles.programs;

function ArtworkLayer({ xml, left, top }) {
  return <SvgXml xml={xml} style={artworkLayerStyle(left, top)} />;
}

function ProgramArtwork({ direction }) {
  return (
    <View style={styles.artwork}>
      <ArtworkLayer xml={svgBase} left={0} top={0} />
      <ArtworkLayer xml={svgRearOrbits} left={-36.1} top={-21.1} />
      <ArtworkLayer xml={svgVioletDisk} left={113.35} top={-9.94} />
      <ArtworkLayer xml={svgAngularRibbon} left={23.86} top={19.89} />
      <ArtworkLayer xml={svgDiskFrontWeave} left={226.71} top={122.3} />
      <ArtworkLayer xml={svgForegroundOrbit} left={-16.9} top={-15.91} />
      <ArtworkLayer xml={svgGeometricAccents} left={25.85} top={25.85} />

      <View style={styles.posterBadges}>
        <Text style={styles.categoryBadge}>{direction.category}</Text>
        <Text style={styles.directionBadge}>НАПРАВЛЕНИЕ</Text>
      </View>
      <View style={styles.posterCaption}>
        <Text style={styles.posterWords}>{direction.poster}</Text>
        <Text style={styles.posterArrow}>↗</Text>
      </View>
    </View>
  );
}

function ProgramCardContent({ direction }) {
  return (
    <>
      <ProgramArtwork direction={direction} />
      <View style={styles.programInfo}>
        <Text style={styles.programName}>{direction.title}</Text>
        <Text style={styles.programDescription}>{direction.description}</Text>
        <View style={styles.skillTags}>
          {direction.skills.map((skill) => (
            <View key={skill} style={styles.skillTag}>
              <Text style={styles.skillTagText}>{skill}</Text>
            </View>
          ))}
        </View>
      </View>
    </>
  );
}

export default function Programs() {
  const [index, setIndex] = useState(0);
  const [savedIds, setSavedIds] = useState([]);
  const positionRef = useRef(null);
  const panResponderRef = useRef(null);
  const swipeActionRef = useRef(() => {});
  const isAnimatingRef = useRef(false);
  const currentIndexRef = useRef(0);
  const { width: screenWidth } = Dimensions.get('window');
  const position = positionRef.current || (positionRef.current = new Animated.ValueXY());
  const currentDirection = directions[index];
  const nextDirection = directions[index + 1];
  currentIndexRef.current = index;

  useLayoutEffect(() => {
    position.setValue({ x: 0, y: 0 });
  }, [index, position]);

  const swipeCurrentCard = (direction) => {
    const activeDirection = directions[currentIndexRef.current];
    if (!activeDirection || isAnimatingRef.current) return;

    isAnimatingRef.current = true;
    Animated.timing(position, {
      toValue: { x: direction * (screenWidth + 150), y: 0 },
      duration: 230,
      useNativeDriver: false,
    }).start(({ finished }) => {
      if (!finished) {
        isAnimatingRef.current = false;
        return;
      }

      if (direction > 0) {
        setSavedIds((ids) => ids.includes(activeDirection.id) ? ids : [...ids, activeDirection.id]);
      }

      const nextIndex = Math.min(currentIndexRef.current + 1, directions.length);
      currentIndexRef.current = nextIndex;
      setIndex(nextIndex);
      isAnimatingRef.current = false;
    });
  };

  swipeActionRef.current = swipeCurrentCard;

  if (!panResponderRef.current) {
    panResponderRef.current = PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponder: (_event, gesture) => (
        Math.abs(gesture.dx) > 8 && Math.abs(gesture.dx) > Math.abs(gesture.dy)
      ),
      onMoveShouldSetPanResponderCapture: (_event, gesture) => (
        Math.abs(gesture.dx) > 8 && Math.abs(gesture.dx) > Math.abs(gesture.dy)
      ),
      onPanResponderTerminationRequest: () => false,
      onPanResponderMove: (_event, gesture) => {
        if (!isAnimatingRef.current) position.setValue({ x: gesture.dx, y: 0 });
      },
      onPanResponderRelease: (_event, gesture) => {
        if (gesture.dx > SWIPE_DISTANCE || gesture.vx > SWIPE_VELOCITY) {
          swipeActionRef.current(1);
        } else if (gesture.dx < -SWIPE_DISTANCE || gesture.vx < -SWIPE_VELOCITY) {
          swipeActionRef.current(-1);
        } else {
          Animated.spring(position, {
            toValue: { x: 0, y: 0 },
            friction: 7,
            useNativeDriver: false,
          }).start();
        }
      },
      onPanResponderTerminate: () => {
        Animated.spring(position, {
          toValue: { x: 0, y: 0 },
          friction: 7,
          useNativeDriver: false,
        }).start();
      },
    });
  }

  const rotation = position.x.interpolate({
    inputRange: [-screenWidth, 0, screenWidth],
    outputRange: ['-12deg', '0deg', '12deg'],
    extrapolate: 'clamp',
  });
  const skipOpacity = position.x.interpolate({
    inputRange: [-screenWidth * 0.3, 0],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });
  const saveOpacity = position.x.interpolate({
    inputRange: [0, screenWidth * 0.3],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const restartDeck = () => {
    position.setValue({ x: 0, y: 0 });
    currentIndexRef.current = 0;
    setIndex(0);
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.screen}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerLine}>
            <Text style={styles.eyebrow}>ТВОЯ ТРАЕКТОРИЯ</Text>
            <Text style={styles.counter}>{String(Math.min(index + 1, directions.length)).padStart(2, '0')} — {String(directions.length).padStart(2, '0')}</Text>
          </View>
          <View style={styles.titleLine}>
            <Text style={styles.title}>ВЫБЕРИ СВОЁ{ '\n' }НАПРАВЛЕНИЕ</Text>
            <Text style={styles.savedCount}>♡ {String(savedIds.length).padStart(2, '0')}</Text>
          </View>
        </View>

        {currentDirection ? (
          <View style={styles.deck}>
            {nextDirection && (
              <View pointerEvents="none" style={[styles.programCard, styles.secondCard]}>
                <ProgramCardContent direction={nextDirection} />
              </View>
            )}
            {directions[index + 2] && (
              <View pointerEvents="none" style={[styles.programCard, styles.thirdCard]} />
            )}

            <Animated.View
              accessibilityRole="button"
              accessibilityLabel={`${currentDirection.title}. Проведи влево, чтобы пропустить, или вправо, чтобы сохранить.`}
              {...panResponderRef.current.panHandlers}
              style={[
                styles.programCard,
                styles.activeCard,
                {
                  transform: [
                    ...position.getTranslateTransform(),
                    { rotate: rotation },
                  ],
                },
              ]}
            >
              <ProgramCardContent direction={currentDirection} />
              <Animated.View pointerEvents="none" style={[styles.decisionStamp, styles.skipStamp, { opacity: skipOpacity }]}>
                <Text style={styles.skipStampText}>ПРОПУСТИТЬ</Text>
              </Animated.View>
              <Animated.View pointerEvents="none" style={[styles.decisionStamp, styles.saveStamp, { opacity: saveOpacity }]}>
                <Text style={styles.saveStampText}>МОЁ</Text>
              </Animated.View>
            </Animated.View>
          </View>
        ) : (
          <View style={styles.emptyDeck}>
            <Text style={styles.emptyIcon}>✦</Text>
            <Text style={styles.emptyTitle}>Все направления просмотрены</Text>
            <Text style={styles.emptyDescription}>В подборке сохранено: {savedIds.length}. Можно пройти карточки ещё раз.</Text>
            <Button onPress={restartDeck} style={styles.restartButton}>
              <Text style={screenStyles.button.label}>ПОСМОТРЕТЬ ЕЩЁ</Text>
            </Button>
          </View>
        )}

        {currentDirection && (
          <>
            <View style={styles.actions}>
              <Button variant="outline" accessibilityLabel="Пропустить направление" onPress={() => swipeActionRef.current(-1)} style={styles.skipButton}>
                <Text style={styles.skipButtonIcon}>×</Text>
              </Button>
              <Button accessibilityLabel={`Сохранить направление ${currentDirection.title}`} onPress={() => swipeActionRef.current(1)} style={styles.likeButton}>
                <Text style={screenStyles.button.label}>♡  В МОЮ ПОДБОРКУ</Text>
              </Button>
            </View>
            <Text style={styles.hint}>Свайпни вправо, если направление откликается</Text>
            <Text style={styles.disclaimer}>Примеры направлений. Форматы и требования зависят от вуза.</Text>
          </>
        )}
      </ScrollView>
      <BottomTabs active="programs" />
    </SafeAreaView>
  );
}
