import {ArrowUp} from 'lucide-react';
import {useEffect, useState} from 'react';
import AboutSection from './components/AboutSection';
import AchievementsSection from './components/AchievementsSection';
import ContactSection from './components/ContactSection';
import DigitalMarketingSection from './components/DigitalMarketingSection';
import EducationSection from './components/EducationSection';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import ProjectsSection from './components/ProjectsSection';
import ResumeSection from './components/ResumeSection';
import SkillsSection from './components/SkillsSection';
import {initialPortfolioData} from './data/portfolioData';
import {
  AchievementItem,
  ActivityItem,
  DigitalMarketingJourney,
  PortfolioData,
  ProjectItem,
  ResumeDocument,
  SkillCategory,
} from './types/portfolio';
import {
  clearPortfolioData,
  loadPortfolioData,
  loadThemePreference,
  savePortfolioData,
  saveThemePreference,
} from './utils/storage';

export default function App() {
  const [data, setData] = useState<PortfolioData>(initialPortfolioData);
  const [hasCustomEdits, setHasCustomEdits] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadThemePreference());
  const [showFloatingTop, setShowFloatingTop] = useState(false);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveThemePreference(theme);
  }, [theme]);

  // Hydrate persisted edits/uploads from IndexedDB
  useEffect(() => {
    let active = true;
    loadPortfolioData(initialPortfolioData).then((loaded) => {
      if (!active) return;
      const hydrated: PortfolioData = {
        ...loaded,
        profile: {
          ...loaded.profile,
          profilePhotoUrl:
            loaded.profile.profilePhotoUrl || initialPortfolioData.profile.profilePhotoUrl,
        },
      };
      setData(hydrated);
      const isModified = JSON.stringify(hydrated) !== JSON.stringify(initialPortfolioData);
      setHasCustomEdits(isModified);
    });
    return () => {
      active = false;
    };
  }, []);

  // Show back-to-top button after scrolling
  useEffect(() => {
    const onScroll = () => {
      setShowFloatingTop(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const updateAndPersist = (updater: (prev: PortfolioData) => PortfolioData) => {
    setData((prev) => {
      const next = updater(prev);
      setHasCustomEdits(true);
      void savePortfolioData(next);
      return next;
    });
  };

  const handleResetAllEdits = async () => {
    await clearPortfolioData();
    setData(initialPortfolioData);
    setHasCustomEdits(false);
  };

  const handleUpdateProfilePhoto = (profilePhotoUrl: string | null) => {
    updateAndPersist((prev) => ({
      ...prev,
      profile: {...prev.profile, profilePhotoUrl},
    }));
  };

  const handleUpdateSkills = (skillCategories: SkillCategory[]) => {
    updateAndPersist((prev) => ({...prev, skillCategories}));
  };

  const handleUpdateProject = (updatedProject: ProjectItem) => {
    updateAndPersist((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === updatedProject.id ? updatedProject : p)),
    }));
  };

  const handleAddProject = (newProject: ProjectItem) => {
    updateAndPersist((prev) => ({
      ...prev,
      projects: [...prev.projects, newProject],
    }));
  };

  const handleUpdateDigitalMarketing = (digitalMarketing: DigitalMarketingJourney) => {
    updateAndPersist((prev) => ({...prev, digitalMarketing}));
  };

  const handleUpdateActivities = (activities: ActivityItem[]) => {
    updateAndPersist((prev) => ({...prev, activities}));
  };

  const handleUpdateAchievements = (achievements: AchievementItem[]) => {
    updateAndPersist((prev) => ({...prev, achievements}));
  };

  const handleUpdateResume = (resume: ResumeDocument | null) => {
    updateAndPersist((prev) => ({...prev, resume}));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar brandName={data.profile.fullName} />

      <main className="flex-1">
        <HeroSection
          profile={data.profile}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
          onUpdateProfilePhoto={handleUpdateProfilePhoto}
          hasCustomEdits={hasCustomEdits}
          onResetAllEdits={handleResetAllEdits}
        />

        <AboutSection profile={data.profile} paragraphs={data.aboutParagraphs} />

        <EducationSection education={data.education} />

        <SkillsSection
          categories={data.skillCategories}
          onUpdateCategories={handleUpdateSkills}
        />

        <ProjectsSection
          projects={data.projects}
          onUpdateProject={handleUpdateProject}
          onAddProject={handleAddProject}
        />

        <DigitalMarketingSection
          journey={data.digitalMarketing}
          onUpdateJourney={handleUpdateDigitalMarketing}
        />

        <ExperienceSection
          activities={data.activities}
          onUpdateActivities={handleUpdateActivities}
        />

        <AchievementsSection
          achievements={data.achievements}
          onUpdateAchievements={handleUpdateAchievements}
        />

        <ResumeSection
          profile={data.profile}
          resume={data.resume}
          onUpdateResume={handleUpdateResume}
        />

        <ContactSection profile={data.profile} />
      </main>

      <Footer profile={data.profile} />

      {showFloatingTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
          aria-label="Scroll back to top"
          className="fixed bottom-5 right-5 z-30 w-11 h-11 rounded-full bg-[#0B1E3D] hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white shadow-lg flex items-center justify-center transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
