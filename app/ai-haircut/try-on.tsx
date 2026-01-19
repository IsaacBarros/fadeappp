import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '@/constants/theme';
import * as ImagePicker from 'expo-image-picker';
import GeminiService, { HaircutSuggestion } from '@/api/services/GeminiService';
import {
  GestureHandlerRootView,
  PanGestureHandler,
  PanGestureHandlerGestureEvent,
} from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

type Step = 'upload' | 'analyzing' | 'suggestions' | 'generating' | 'result';

export default function AIHaircutTryOn() {
  const router = useRouter();
  
  const [step, setStep] = useState<Step>('upload');
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<HaircutSuggestion[]>([]);
  const [selectedSuggestion, setSelectedSuggestion] = useState<HaircutSuggestion | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (!permissionResult.granted) {
      Alert.alert('Permissão negada', 'Você precisa permitir acesso à galeria.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.9,
    });

    if (!result.canceled) {
      const imageUri = result.assets[0].uri;
      setOriginalImage(imageUri);
      await analyzeFace(imageUri);
    }
  };

  const analyzeFace = async (imageUri: string) => {
    setStep('analyzing');
    
    try {
      const suggestions = await GeminiService.analyzeHairPhoto(imageUri);
      setSuggestions(suggestions);
      setStep('suggestions');
    } catch (error: any) {
      Alert.alert('Erro', error.message || 'Erro ao analisar foto');
      setStep('upload');
      setOriginalImage(null);
    }
  };

  const handleSelectSuggestion = async (suggestion: HaircutSuggestion) => {
    setSelectedSuggestion(suggestion);
    setStep('generating');

    try {
      const generatedUri = await GeminiService.generateHaircutImage(
        originalImage!,
        suggestion
      );
      setGeneratedImage(generatedUri);
      setStep('result');
    } catch (error: any) {
      Alert.alert('Erro', error.message || 'Erro ao gerar preview');
      setStep('suggestions');
    }
  };

  const handleReset = () => {
    setStep('upload');
    setOriginalImage(null);
    setSuggestions([]);
    setSelectedSuggestion(null);
    setGeneratedImage(null);
  };

  const renderUploadStep = () => (
    <View style={styles.centerContent}>
      <View style={styles.uploadIcon}>
        <Text style={styles.uploadIconText}>📸</Text>
      </View>
      
      <Text style={styles.title}>Experimentar Cortes com IA</Text>
      <Text style={styles.subtitle}>
        Tire ou escolha uma foto do seu rosto e nossa IA vai sugerir os melhores cortes para você!
      </Text>

      <TouchableOpacity style={styles.primaryButton} onPress={pickImage}>
        <Text style={styles.primaryButtonText}>Escolher Foto</Text>
      </TouchableOpacity>
    </View>
  );

  const renderAnalyzingStep = () => (
    <View style={styles.centerContent}>
      {originalImage && (
        <Image source={{ uri: originalImage }} style={styles.previewImage} />
      )}
      
      <ActivityIndicator size="large" color={Colors.primary} style={styles.loader} />
      
      <Text style={styles.title}>Analisando sua foto...</Text>
      <Text style={styles.subtitle}>
        Nossa IA está estudando seu rosto para sugerir os melhores cortes ✨
      </Text>
    </View>
  );

  const renderSuggestionsStep = () => (
    <View style={styles.fullContent}>
      {originalImage && (
        <View style={styles.originalImageContainer}>
          <Image source={{ uri: originalImage }} style={styles.originalImage} />
        </View>
      )}

      <Text style={styles.sectionTitle}>Escolha seu novo visual</Text>
      <Text style={styles.sectionSubtitle}>
        Selecione uma das sugestões para ver o preview
      </Text>

      <ScrollView style={styles.suggestionsList} showsVerticalScrollIndicator={false}>
        {suggestions.map((suggestion) => (
          <TouchableOpacity
            key={suggestion.id}
            style={styles.suggestionCard}
            onPress={() => handleSelectSuggestion(suggestion)}
            activeOpacity={0.7}
          >
            <View style={styles.suggestionContent}>
              <Text style={styles.suggestionName}>{suggestion.name}</Text>
              <Text style={styles.suggestionDescription}>{suggestion.description}</Text>
            </View>
            <Text style={styles.suggestionArrow}>›</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.secondaryButton} onPress={handleReset}>
        <Text style={styles.secondaryButtonText}>Escolher Outra Foto</Text>
      </TouchableOpacity>
    </View>
  );

  const renderGeneratingStep = () => (
    <View style={styles.centerContent}>
      {originalImage && (
        <Image source={{ uri: originalImage }} style={styles.previewImage} />
      )}
      
      <ActivityIndicator size="large" color={Colors.primary} style={styles.loader} />
      
      <Text style={styles.title}>Gerando seu novo visual...</Text>
      <Text style={styles.subtitle}>
        {selectedSuggestion?.name}
      </Text>
      <Text style={styles.subtitleSmall}>
        Isso pode levar alguns segundos ⏳
      </Text>
    </View>
  );

  const renderResultStep = () => (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={styles.fullContent}>
        <Text style={styles.sectionTitle}>Seu novo visual!</Text>
        <Text style={styles.sectionSubtitle}>{selectedSuggestion?.name}</Text>

        {/* Comparador de Imagens */}
        <BeforeAfterSlider
          beforeImage={originalImage!}
          afterImage={generatedImage!}
        />

        <View style={styles.resultInfo}>
          <Text style={styles.resultDescription}>{selectedSuggestion?.description}</Text>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.secondaryButtonOutline]}
            onPress={handleReset}
          >
            <Text style={styles.secondaryButtonText}>Tentar Outro</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.primaryButton]}
            onPress={() => {
              Alert.alert(
                'Agendar Corte',
                'Gostaria de agendar este corte em uma barbearia?',
                [
                  { text: 'Mais Tarde', style: 'cancel' },
                  {
                    text: 'Agendar',
                    onPress: () => router.push('/(tabs)/buscar'),
                  },
                ]
              );
            }}
          >
            <Text style={styles.primaryButtonText}>Agendar Corte</Text>
          </TouchableOpacity>
        </View>
      </View>
    </GestureHandlerRootView>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>‹ Voltar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {step === 'upload' && renderUploadStep()}
        {step === 'analyzing' && renderAnalyzingStep()}
        {step === 'suggestions' && renderSuggestionsStep()}
        {step === 'generating' && renderGeneratingStep()}
        {step === 'result' && renderResultStep()}
      </ScrollView>
    </SafeAreaView>
  );
}

// Componente de comparação Before/After com slider
function BeforeAfterSlider({ beforeImage, afterImage }: { beforeImage: string; afterImage: string }) {
  const sliderPosition = useSharedValue(SCREEN_WIDTH / 2);
  const imageWidth = SCREEN_WIDTH - (Spacing.lg * 2);
  const imageHeight = imageWidth * 1.2; // Aspect ratio 5:6

  const onGestureEvent = (event: any) => {
    'worklet';
    const newPosition = event.x;
    if (newPosition >= 0 && newPosition <= imageWidth) {
      sliderPosition.value = newPosition;
    }
  };

  const clipStyle = useAnimatedStyle(() => {
    return {
      width: sliderPosition.value,
    };
  });

  const sliderStyle = useAnimatedStyle(() => {
    return {
      left: sliderPosition.value - 2,
    };
  });

  return (
    <View style={styles.sliderContainer}>
      <Text style={styles.sliderInstruction}>👆 Arraste para comparar</Text>
      
      <PanGestureHandler
        onGestureEvent={(event) => {
          onGestureEvent(event.nativeEvent);
        }}
      >
        <Animated.View style={[styles.imageContainer, { width: imageWidth, height: imageHeight }]}>
          {/* Imagem "Depois" (fundo) */}
          <Image
            source={{ uri: afterImage }}
            style={[styles.sliderImage, { width: imageWidth, height: imageHeight }]}
            resizeMode="cover"
          />

          {/* Imagem "Antes" (com clip) */}
          <Animated.View style={[styles.clipContainer, clipStyle]}>
            <Image
              source={{ uri: beforeImage }}
              style={[styles.sliderImage, { width: imageWidth, height: imageHeight }]}
              resizeMode="cover"
            />
          </Animated.View>

          {/* Labels */}
          <View style={styles.labelBefore}>
            <Text style={styles.labelText}>ANTES</Text>
          </View>
          <View style={styles.labelAfter}>
            <Text style={styles.labelText}>DEPOIS</Text>
          </View>

          {/* Slider divisor */}
          <Animated.View style={[styles.slider, sliderStyle]}>
            <View style={styles.sliderHandle}>
              <Text style={styles.sliderIcon}>⬅️➡️</Text>
            </View>
          </Animated.View>
        </Animated.View>
      </PanGestureHandler>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  backButton: {
    padding: Spacing.sm,
  },
  backButtonText: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '600',
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.xl * 2,
  },
  fullContent: {
    flex: 1,
    paddingVertical: Spacing.xl,
  },
  uploadIcon: {
    width: 100,
    height: 100,
    borderRadius: BorderRadius.round,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xl,
    ...Shadows.green,
  },
  uploadIconText: {
    fontSize: 50,
  },
  title: {
    ...Typography.h1,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.xl,
    paddingHorizontal: Spacing.lg,
  },
  subtitleSmall: {
    ...Typography.small,
    color: Colors.textTertiary,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
  primaryButton: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.xl * 2,
    paddingVertical: Spacing.md,
    ...Shadows.green,
  },
  primaryButtonText: {
    ...Typography.body,
    color: Colors.textOnPrimary,
    fontWeight: '600',
  },
  secondaryButton: {
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    marginTop: Spacing.lg,
  },
  secondaryButtonOutline: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: 'transparent',
  },
  secondaryButtonText: {
    ...Typography.body,
    color: Colors.textPrimary,
    fontWeight: '600',
    textAlign: 'center',
  },
  loader: {
    marginVertical: Spacing.xl,
  },
  previewImage: {
    width: 200,
    height: 267,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.xl,
  },
  originalImageContainer: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  originalImage: {
    width: 120,
    height: 160,
    borderRadius: BorderRadius.md,
  },
  sectionTitle: {
    ...Typography.h2,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  sectionSubtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  suggestionsList: {
    flex: 1,
  },
  suggestionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  suggestionContent: {
    flex: 1,
  },
  suggestionName: {
    ...Typography.h3,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  suggestionDescription: {
    ...Typography.small,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  suggestionArrow: {
    fontSize: 32,
    color: Colors.primary,
    marginLeft: Spacing.md,
  },
  sliderContainer: {
    alignItems: 'center',
    marginVertical: Spacing.xl,
  },
  sliderInstruction: {
    ...Typography.small,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
    textAlign: 'center',
  },
  imageContainer: {
    position: 'relative',
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: Colors.primary,
    ...Shadows.green,
  },
  sliderImage: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  clipContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    overflow: 'hidden',
  },
  slider: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: Colors.primary,
  },
  sliderHandle: {
    position: 'absolute',
    top: '50%',
    left: -18,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.green,
  },
  sliderIcon: {
    fontSize: 16,
  },
  labelBefore: {
    position: 'absolute',
    top: Spacing.md,
    left: Spacing.md,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  labelAfter: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
    backgroundColor: 'rgba(180, 255, 57, 0.9)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  labelText: {
    ...Typography.small,
    fontWeight: '700',
    color: Colors.textPrimary,
    fontSize: 10,
    letterSpacing: 1,
  },
  comparisonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: Spacing.xl,
  },
  comparisonImage: {
    alignItems: 'center',
  },
  comparisonLabel: {
    ...Typography.small,
    color: Colors.textSecondary,
    fontWeight: '600',
    marginBottom: Spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  comparisonPhoto: {
    width: 150,
    height: 200,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  resultInfo: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  resultDescription: {
    ...Typography.body,
    color: Colors.textPrimary,
    lineHeight: 24,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  button: {
    flex: 1,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
