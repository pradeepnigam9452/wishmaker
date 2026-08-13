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
  HelpCircle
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
    theme: 'Romantic',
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
      template: occ.defaultTemplate,
      title: occ.defaultTitle,
      message: occ.defaultMessage,
    }));
  };

  const updateFormData = (fields) => {
    setFormData((prev) => ({ ...prev, ...fields }));
  };

  const STEPS = [
    { id: 1, name: 'Occasion' },
    { id: 2, name: 'Basic Info' },
    { id: 3, name: 'Photos' },
    { id: 4, name: 'Music' },
    { id: 5, name: 'Template' },
    { id: 6, name: 'Story' },
    { id: 7, name: 'Timeline' },
    { id: 8, name: 'Style' },
    { id: 9, name: 'Surprise & Lock' },
  ];

  const validateAndNext = () => {
    setValidationError('');

    if (currentStep === 2) {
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
      setValidationError('Please complete the basic information step (Your Name, Recipient Name, Title, Message).');
      setCurrentStep(2);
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

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Wizard Title Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-rose-500 to-amber-400 flex items-center justify-center text-white font-bold text-xs shadow-md">
                <Sparkles className="w-4 h-4" />
              </span>
              <h1 className="text-2xl font-black text-white tracking-tight">Wish Creation Wizard</h1>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Customize your digital surprise step-by-step with real-time live preview.
            </p>
          </div>

          {/* Mobile View Toggle */}
          <div className="flex sm:hidden bg-slate-900 p-1 rounded-xl border border-slate-800 self-start">
            <button
              type="button"
              onClick={() => setMobileTab('form')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                mobileTab === 'form' ? 'bg-rose-500 text-white shadow-md' : 'text-slate-400'
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" /> Edit Form
            </button>
            <button
              type="button"
              onClick={() => setMobileTab('preview')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                mobileTab === 'preview' ? 'bg-rose-500 text-white shadow-md' : 'text-slate-400'
              }`}
            >
              <Eye className="w-3.5 h-3.5" /> Live Preview
            </button>
          </div>

          <button
            type="button"
            onClick={handleGenerateWish}
            disabled={isSubmitting}
            className="hidden sm:inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white font-extrabold text-sm shadow-lg shadow-rose-500/25 hover:scale-105 transition-all"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-300" /> Generate Wish ✨
              </>
            )}
          </button>
        </div>

        {/* Stepper Indicator */}
        <div className="overflow-x-auto pb-2 scrollbar-none">
          <div className="flex items-center gap-2 min-w-max">
            {STEPS.map((step) => {
              const isActive = currentStep === step.id;
              const isDone = currentStep > step.id;

              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setCurrentStep(step.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20'
                      : isDone
                      ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      : 'bg-slate-900/60 text-slate-500 border border-slate-800'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                    isActive ? 'bg-white text-rose-600' : isDone ? 'bg-rose-500/30 text-rose-300' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {isDone ? <CheckCircle2 className="w-3.5 h-3.5 text-rose-400" /> : step.id}
                  </span>
                  <span>{step.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {validationError && (
          <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-2xl text-red-400 text-xs font-semibold">
            {validationError}
          </div>
        )}

        {/* Main Content Layout: Desktop Split Screen */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Creation Form Panel */}
          <div className={`lg:col-span-6 space-y-6 ${mobileTab === 'preview' ? 'hidden lg:block' : 'block'}`}>
            <div className="p-6 bg-slate-900/80 border border-slate-800 rounded-3xl shadow-xl min-h-[500px]">
              
              {currentStep === 1 && (
                <OccasionSelector
                  selectedOccasion={formData.occasion}
                  onSelect={handleOccasionSelect}
                />
              )}

              {currentStep === 2 && (
                <BasicInfoForm
                  formData={formData}
                  onChange={updateFormData}
                />
              )}

              {currentStep === 3 && (
                <ImageUploader
                  images={formData.images}
                  onChange={(images) => updateFormData({ images })}
                />
              )}

              {currentStep === 4 && (
                <MusicUploader
                  music={formData.music}
                  onChange={(music) => updateFormData({ music })}
                />
              )}

              {currentStep === 5 && (
                <TemplateSelector
                  selectedTemplate={formData.template}
                  onSelect={(template) => updateFormData({ template })}
                />
              )}

              {currentStep === 6 && (
                <StoryBuilder
                  story={formData.story}
                  uploadedImages={formData.images}
                  onChange={(story) => updateFormData({ story })}
                />
              )}

              {currentStep === 7 && (
                <TimelineBuilder
                  timeline={formData.timeline}
                  uploadedImages={formData.images}
                  onChange={(timeline) => updateFormData({ timeline })}
                />
              )}

              {currentStep === 8 && (
                <Customizer
                  customColors={formData.customColors}
                  onChange={(customColors) => updateFormData({ customColors })}
                />
              )}

              {currentStep === 9 && (
                <SurpriseRevealSettings
                  surpriseReveal={formData.surpriseReveal}
                  passwordProtected={formData.passwordProtected}
                  password={formData.password}
                  secretMessage={formData.secretMessage}
                  countdown={formData.countdown}
                  onChange={(key, val) => updateFormData({ [key]: val })}
                />
              )}

            </div>

            {/* Step Navigation Controls */}
            <div className="flex items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 font-bold text-xs border border-slate-700 transition-all flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" /> Previous
              </button>

              {currentStep < STEPS.length ? (
                <button
                  type="button"
                  onClick={validateAndNext}
                  className="px-6 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-extrabold text-xs shadow-md shadow-rose-500/25 transition-all flex items-center gap-1.5"
                >
                  Next Step <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleGenerateWish}
                  disabled={isSubmitting}
                  className="px-8 py-3 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white font-extrabold text-sm shadow-xl shadow-rose-500/30 hover:scale-105 transition-all flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-amber-300" /> Generate Wish ✨
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Live Preview Panel */}
          <div className={`lg:col-span-6 sticky top-20 ${mobileTab === 'form' ? 'hidden lg:block' : 'block'}`}>
            <WishPreview formData={formData} />
          </div>

        </div>

      </div>

      {/* Share Modal Popup */}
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
    <Suspense fallback={
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-slate-400 text-sm font-medium flex items-center gap-2">
          <div className="w-5 h-5 border-2 border-rose-500 border-t-transparent rounded-full animate-spin" />
          Loading creation wizard...
        </div>
      </div>
    }>
      <CreateWishContent />
    </Suspense>
  );
}
