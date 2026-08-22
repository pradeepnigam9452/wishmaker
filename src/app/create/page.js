'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { 
  Sparkles, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Eye, 
  Edit3, 
  Loader2, 
  Heart,
  Music,
  Camera,
  Palette,
  Gift,
  Lock,
  Sun,
  Moon,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Milestone
} from 'lucide-react';

import OccasionSelector, { OCCASIONS } from '@/components/OccasionSelector';
import BasicInfoForm from '@/components/BasicInfoForm';
import ImageUploader from '@/components/ImageUploader';
import MusicUploader from '@/components/MusicUploader';
import TemplateSelector from '@/components/TemplateSelector';
import StoryBuilder from '@/components/StoryBuilder';
import TimelineBuilder from '@/components/TimelineBuilder';
import Customizer from '@/components/Customizer';
import SurpriseRevealSettings from '@/components/SurpriseRevealSettings';
import WishPreview from '@/components/WishPreview';
import ShareModal from '@/components/ShareModal';

function CreateWishContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [currentStep, setCurrentStep] = useState(1);
  const [mobileTab, setMobileTab] = useState('form'); // 'form' | 'preview'
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [generatedWish, setGeneratedWish] = useState(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Collapsible extras in Step 4
  const [showStoryBuilder, setShowStoryBuilder] = useState(false);
  const [showTimelineBuilder, setShowTimelineBuilder] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    occasion: 'Birthday',
    senderName: '',
    recipientName: '',
    title: 'Happy Birthday! 🎂🎉',
    message: 'Wishing you a day filled with laughter, joy, and all the sweet moments you deserve!',
    images: [],
    music: {
      url: '',
      filename: '',
      startTime: '00:00',
      autoPlayTrigger: 'Immediately'
    },
    theme: 'Birthday',
    template: 'Birthday',
    customColors: {
      primary: '#e11d48',
      secondary: '#f43f5e',
      bgStyle: 'gradient-rose',
      font: 'sans',
      buttonStyle: 'rounded-full'
    },
    story: [],
    timeline: [],
    secretMessage: {
      enabled: false,
      title: '💌 One More Thing...',
      content: ''
    },
    surpriseReveal: {
      enabled: true,
      boxText: 'Someone created a special surprise for you...',
      buttonText: 'Open Your Surprise ❤️',
      countdown: true
    },
    passwordProtected: false,
    password: '',
    countdown: {
      enabled: false,
      title: 'Countdown to the Special Day',
      targetDate: ''
    }
  });

  // 4 Consolidated, Streamlined Steps
  const STEPS = [
    { id: 1, name: 'Occasion & Message', short: 'Details', icon: Heart, desc: 'Occasion & Personal Message' },
    { id: 2, name: 'Photos & Music', short: 'Media', icon: Camera, desc: 'Photos & Background Song' },
    { id: 3, name: 'Theme & Style', short: 'Design', icon: Palette, desc: 'Template & Visual Style' },
    { id: 4, name: 'Surprise & Extras', short: 'Surprise', icon: Gift, desc: 'Surprise Box & Extras' },
  ];

  // Handle URL query parameter pre-selecting occasion e.g. /create?occasion=Anniversary
  useEffect(() => {
    const occParam = searchParams?.get('occasion');
    if (occParam) {
      const match = OCCASIONS.find(o => o.id.toLowerCase() === occParam.toLowerCase());
      if (match) {
        handleOccasionSelect(match);
      }
    }
  }, [searchParams]);

  const handleOccasionSelect = (occ) => {
    setFormData((prev) => ({
      ...prev,
      occasion: occ.id,
      template: occ.defaultTemplate || 'Birthday',
      title: occ.defaultTitle || prev.title,
      message: occ.defaultMessage || prev.message,
    }));
  };

  const updateFormData = (fields) => {
    setFormData((prev) => ({ ...prev, ...fields }));
  };

  const validateAndNext = () => {
    setValidationError('');

    if (currentStep === 1) {
      if (!formData.senderName.trim()) {
        setValidationError('Please enter your name.');
        return;
      }
      if (!formData.recipientName.trim()) {
        setValidationError('Please enter the recipient name.');
        return;
      }
      if (!formData.title.trim()) {
        setValidationError('Please enter a title for your wish.');
        return;
      }
      if (!formData.message.trim()) {
        setValidationError('Please enter your personal message.');
        return;
      }
    }

    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleGenerateWish = async () => {
    setValidationError('');

    if (!formData.senderName || !formData.recipientName || !formData.title || !formData.message) {
      setValidationError('Please complete the basic information (Your Name, Recipient Name, Title, Message).');
      setCurrentStep(1);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/wishes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (data.success && data.wish) {
        setGeneratedWish(data.wish);
        setIsShareModalOpen(true);

        // Client-side backup cache
        try {
          const recent = JSON.parse(localStorage.getItem('wishmaker_recent_wishes') || '[]');
          const updated = [data.wish, ...recent.filter(w => w.slug !== data.wish.slug)].slice(0, 20);
          localStorage.setItem('wishmaker_recent_wishes', JSON.stringify(updated));
        } catch (e) {
          // Ignore localStorage errors
        }
      } else {
        setValidationError(data.error || 'Failed to generate wish.');
      }
    } catch (err) {
      console.error('Error generating wish:', err);
      setValidationError('An error occurred while generating your wish. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const pageBg = isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900';
  const cardBg = isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200';
  const subText = isDarkMode ? 'text-slate-400' : 'text-slate-500';

  return (
    <div className={`min-h-screen ${pageBg} transition-colors duration-300 py-6 px-4 sm:px-6 lg:px-8`}>
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Top Header Card */}
        <div className={`p-5 sm:p-6 rounded-3xl border ${cardBg} shadow-sm`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-rose-500 to-amber-500 flex items-center justify-center text-white font-black shadow-md shadow-rose-500/20">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                  Create Digital Wish
                </h1>
                <p className="text-xs text-slate-500 mt-0.5">
                  Personalize your digital surprise in 4 easy steps
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 self-end sm:self-center">
              {/* Mobile View Toggle */}
              <div className="flex sm:hidden p-1 rounded-xl border bg-slate-100 border-slate-200">
                <button
                  type="button"
                  onClick={() => setMobileTab('form')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                    mobileTab === 'form' ? 'bg-rose-500 text-white shadow-xs' : 'text-slate-600'
                  }`}
                >
                  <Edit3 className="w-3.5 h-3.5" /> Edit Form
                </button>
                <button
                  type="button"
                  onClick={() => setMobileTab('preview')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                    mobileTab === 'preview' ? 'bg-rose-500 text-white shadow-xs' : 'text-slate-600'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" /> Preview
                </button>
              </div>

              {/* Top Generate Button */}
              <button
                type="button"
                onClick={handleGenerateWish}
                disabled={isSubmitting}
                className="hidden sm:inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs shadow-md shadow-rose-500/20 hover:scale-[1.02] transition-all disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Creating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-200" /> Create Wish ✨
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Stepper Navigation (4 Steps) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-5 pt-4 border-t border-slate-100">
            {STEPS.map((step) => {
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;

              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setCurrentStep(step.id)}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    isActive
                      ? 'bg-rose-50/80 border-rose-500 ring-2 ring-rose-500/20 shadow-xs'
                      : isCompleted
                      ? 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                      : 'bg-white border-slate-200 hover:bg-slate-50 opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                      isActive
                        ? 'bg-rose-500 text-white shadow-xs'
                        : isCompleted
                        ? 'bg-emerald-500 text-white'
                        : 'bg-slate-100 text-slate-500 border border-slate-200'
                    }`}>
                      {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : step.id}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className={`text-xs font-bold truncate ${isActive ? 'text-rose-600' : 'text-slate-800'}`}>
                        {step.name}
                      </div>
                      <p className="text-[10px] text-slate-500 truncate hidden sm:block">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Validation Alert */}
        {validationError && (
          <div className="p-3.5 bg-red-50 border border-red-200 rounded-2xl text-red-600 text-xs font-semibold flex items-center gap-2.5 animate-pulse">
            <span className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center shrink-0 text-xs">⚠️</span>
            <span>{validationError}</span>
          </div>
        )}

        {/* Main 2-Column Split: Form + Live Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Form Panel */}
          <div className={`lg:col-span-6 space-y-5 ${mobileTab === 'preview' ? 'hidden lg:block' : 'block'}`}>
            <div className={`p-6 rounded-3xl border ${cardBg} shadow-sm space-y-6 min-h-[500px]`}>
              
              {/* STEP 1: Occasion & Basic Info */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <OccasionSelector
                    selectedOccasion={formData.occasion}
                    onSelect={handleOccasionSelect}
                  />

                  <div className="pt-5 border-t border-slate-100">
                    <BasicInfoForm
                      formData={formData}
                      onChange={updateFormData}
                    />
                  </div>
                </div>
              )}

              {/* STEP 2: Photos & Music */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <ImageUploader
                    images={formData.images}
                    onChange={(images) => updateFormData({ images })}
                  />

                  <div className="pt-5 border-t border-slate-100">
                    <MusicUploader
                      music={formData.music}
                      onChange={(music) => updateFormData({ music })}
                    />
                  </div>
                </div>
              )}

              {/* STEP 3: Template & Theme Customizer */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <TemplateSelector
                    selectedTemplate={formData.template}
                    onSelect={(template) => updateFormData({ template })}
                  />

                  <div className="pt-5 border-t border-slate-100">
                    <Customizer
                      customColors={formData.customColors}
                      onChange={(customColors) => updateFormData({ customColors })}
                    />
                  </div>
                </div>
              )}

              {/* STEP 4: Surprise, Security & Optional Story/Timeline */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <SurpriseRevealSettings
                    surpriseReveal={formData.surpriseReveal}
                    passwordProtected={formData.passwordProtected}
                    password={formData.password}
                    secretMessage={formData.secretMessage}
                    countdown={formData.countdown}
                    onChange={(key, val) => updateFormData({ [key]: val })}
                  />

                  {/* Optional Extras: Interactive Storybook */}
                  <div className="pt-3 border-t border-slate-100 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => setShowStoryBuilder(!showStoryBuilder)}
                      className={`w-full p-3.5 rounded-2xl border flex items-center justify-between text-left transition-all ${
                        formData.story?.length > 0 
                          ? 'bg-rose-50/70 border-rose-300 text-rose-700' 
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
                          <BookOpen className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold flex items-center gap-2">
                            <span>Interactive Story Chapters</span>
                            {formData.story?.length > 0 && (
                              <span className="text-[10px] bg-rose-500 text-white px-2 py-0.5 rounded-full font-semibold">
                                {formData.story.length} active
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500">
                            Optional: Add sequential photo chapters
                          </p>
                        </div>
                      </div>
                      {showStoryBuilder ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                    </button>

                    {showStoryBuilder && (
                      <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70">
                        <StoryBuilder
                          story={formData.story}
                          uploadedImages={formData.images}
                          onChange={(story) => updateFormData({ story })}
                        />
                      </div>
                    )}
                  </div>

                  {/* Optional Extras: Memory Timeline */}
                  <div className="pt-1 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => setShowTimelineBuilder(!showTimelineBuilder)}
                      className={`w-full p-3.5 rounded-2xl border flex items-center justify-between text-left transition-all ${
                        formData.timeline?.length > 0 
                          ? 'bg-amber-50/70 border-amber-300 text-amber-800' 
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                          <Milestone className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold flex items-center gap-2">
                            <span>Memory Timeline Milestones</span>
                            {formData.timeline?.length > 0 && (
                              <span className="text-[10px] bg-amber-500 text-white px-2 py-0.5 rounded-full font-semibold">
                                {formData.timeline.length} active
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500">
                            Optional: Add chronological dates and relationship milestones
                          </p>
                        </div>
                      </div>
                      {showTimelineBuilder ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                    </button>

                    {showTimelineBuilder && (
                      <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70">
                        <TimelineBuilder
                          timeline={formData.timeline}
                          uploadedImages={formData.images}
                          onChange={(timeline) => updateFormData({ timeline })}
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}

            </div>

            {/* Step Navigation Actions */}
            <div className="flex items-center justify-between gap-4 pt-1">
              <button
                type="button"
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 disabled:opacity-30 disabled:cursor-not-allowed shadow-2xs"
              >
                <ArrowLeft className="w-4 h-4" /> Previous Step
              </button>

              {currentStep < STEPS.length ? (
                <button
                  type="button"
                  onClick={validateAndNext}
                  className="px-6 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs shadow-md shadow-rose-500/20 transition-all flex items-center gap-1.5"
                >
                  Next: {STEPS[currentStep].name} <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleGenerateWish}
                  disabled={isSubmitting}
                  className="px-7 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-sm shadow-md shadow-rose-500/25 hover:scale-[1.02] transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-amber-200" /> Create Wish ✨
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Live Preview Panel */}
          <div className={`lg:col-span-6 lg:sticky lg:top-6 ${mobileTab === 'form' ? 'hidden lg:block' : 'block'}`}>
            <div className={`p-5 rounded-3xl border ${cardBg} shadow-sm space-y-3.5`}>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                  <Eye className="w-4 h-4 text-rose-500" />
                  <span>Real-time Live Preview</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 font-semibold">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  Live Sync
                </div>
              </div>

              <WishPreview formData={formData} />
            </div>
          </div>

        </div>

      </div>

      {/* Share Modal Popup upon creation */}
      {generatedWish && (
        <ShareModal
          wishUrl={`/wish/${generatedWish.slug}`}
          recipientName={generatedWish.recipientName}
          isOpen={isShareModalOpen}
          onClose={() => setIsShareModalOpen(false)}
        />
      )}
    </div>
  );
}

export default function CreateWishPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="text-center space-y-3">
            <div className="w-10 h-10 border-3 border-rose-500 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-slate-600 text-sm font-semibold">Loading Wish Creator...</p>
          </div>
        </div>
      }
    >
      <CreateWishContent />
    </Suspense>
  );
}