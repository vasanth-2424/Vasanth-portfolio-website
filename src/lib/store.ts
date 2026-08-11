import { useState, useEffect } from "react";
import { PortfolioData, Project, Skill, Certificate, Experience, Education, Profile, Settings, ContactMessage } from "../types";
import { initialPortfolioData } from "./initialData";

const STORAGE_KEY = "vasanth_portfolio_live_v11_cert_images";

function formatEducationRecord(edu: any): Education {
  let type = edu.type;
  let score = edu.score !== undefined && edu.score !== null && edu.score !== "" ? Number(edu.score) : undefined;
  let cgpa = edu.cgpa !== undefined && edu.cgpa !== null && edu.cgpa !== "" ? Number(edu.cgpa) : undefined;

  const deg = (edu.degree || edu.qualification || "").toString();
  const inst = (edu.institution || edu.schoolName || edu.collegeName || "").toString();
  const dur = (edu.duration || edu.year || "").toString();
  let gr = (edu.grade || "").toString();

  if (!type) {
    if (deg.toUpperCase().includes("SSLC") || deg.toUpperCase().includes("10TH")) {
      type = "SSLC";
    } else if (deg.toUpperCase().includes("HSC") || deg.toUpperCase().includes("12TH")) {
      type = "HSC";
    } else if (deg.toLowerCase().includes("school") || inst.toLowerCase().includes("school")) {
      type = "School";
    } else {
      type = "College";
    }
  }

  if (score === undefined && cgpa === undefined) {
    if (type === "College") {
      const match = gr.match(/([\d.]+)\s*\/\s*10/i) || gr.match(/cgpa[\s:]*([\d.]+)/i);
      if (match) cgpa = parseFloat(match[1]);
      else if (deg.includes("AI & Data Science") || deg.includes("B.Tech")) cgpa = 9.2;
    } else {
      const match = gr.match(/([\d.]+)\s*%/i) || gr.match(/score[\s:]*([\d.]+)/i);
      if (match) score = parseFloat(match[1]);
      else if (type === "SSLC") score = 98.2;
      else if (type === "HSC") score = 97.4;
    }
  }

  if (cgpa !== undefined && (!gr || gr.startsWith("Score:") || gr.startsWith("CGPA:"))) {
    gr = `CGPA: ${cgpa} / 10.0`;
  } else if (score !== undefined && (!gr || gr.startsWith("CGPA:") || gr.startsWith("Score:"))) {
    gr = `Score: ${score}%`;
  }

  const isSchool = type === "SSLC" || type === "HSC" || type === "School";

  return {
    ...edu,
    id: edu.id || `edu-${Date.now()}`,
    type,
    degree: deg,
    institution: inst,
    duration: dur,
    grade: gr,
    score,
    cgpa,
    location: edu.location || "",
    description: edu.description || "",
    achievements: Array.isArray(edu.achievements) ? edu.achievements : [],
    schoolName: isSchool ? inst : undefined,
    qualification: isSchool ? deg : undefined,
    year: isSchool ? dur : undefined,
    collegeName: !isSchool ? inst : undefined,
  };
}

export function getStoredPortfolioData(): PortfolioData {
  if (typeof window === "undefined") return initialPortfolioData;
  try {
    const item = localStorage.getItem(STORAGE_KEY);
    if (!item) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialPortfolioData));
      return initialPortfolioData;
    }
    const parsed = JSON.parse(item);
    if (parsed.settings) {
      parsed.settings = { ...initialPortfolioData.settings, ...parsed.settings };
      if (parsed.settings.themeAccent === "#10B981" || parsed.settings.themeAccent === "#6C63FF" || parsed.settings.themeAccent === "#5850E5" || parsed.settings.themeAccent === "#5b52e0") {
        parsed.settings.themeAccent = "#5850E5";
      }
    } else {
      parsed.settings = { ...initialPortfolioData.settings };
    }
    if (parsed.experience && Array.isArray(parsed.experience)) {
      parsed.experience = parsed.experience.filter((exp: any) => exp && exp.id !== "exp-0" && exp.id !== "exp-1" && exp.id !== "exp-2").map((exp: any) => ({
        ...exp,
        skills: []
      }));
    }
    const rawEducation = parsed.education && Array.isArray(parsed.education) && parsed.education.length > 0
      ? parsed.education
      : initialPortfolioData.education;
    parsed.education = rawEducation.map(formatEducationRecord);

    const result = { ...initialPortfolioData, ...parsed };
    if (result.profile && result.profile.photoUrl && result.profile.photoUrl.includes("1534528741775-53994a69daeb")) {
      result.profile.photoUrl = initialPortfolioData.profile.photoUrl;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
    }
    return result;
  } catch (e) {
    console.error("Failed to parse portfolio data from localStorage:", e);
    return initialPortfolioData;
  }
}

export async function savePortfolioData(data: PortfolioData): Promise<boolean> {
  if (typeof window === "undefined") return false;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    window.dispatchEvent(new CustomEvent("portfolio-data-change"));
    
    return true;
  } catch (e: any) {
    console.error("Failed to save portfolio data:", e);
    let errorMessage = "Failed to save portfolio data.";
    if (e.name === "QuotaExceededError" || e.code === 22 || e.number === 0x8007000E) {
      errorMessage = "Storage quota exceeded! Images have been compressed, but please delete some items to free up space.";
    }
    window.dispatchEvent(new CustomEvent("admin-toast", { detail: { message: errorMessage, type: "error" } }));
    return false;
  }
}

export function resetPortfolioData(): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialPortfolioData));
  window.dispatchEvent(new CustomEvent("portfolio-data-change"));
}

// React hook to access and subscribe to live portfolio data
export function usePortfolioStore() {
  const [data, setData] = useState<PortfolioData>(getStoredPortfolioData);

  useEffect(() => {
    const handleUpdate = () => {
      setData(getStoredPortfolioData());
    };
    window.addEventListener("portfolio-data-change", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      window.removeEventListener("portfolio-data-change", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  // CRUD Actions
  const updateSettings = async (updatedSettings: Partial<Settings>) => {
    const current = getStoredPortfolioData();
    const next = { ...current, settings: { ...current.settings, ...updatedSettings } };
    await savePortfolioData(next);
  };

  return {
    data,
    updateSettings,
    resetData: resetPortfolioData
  };
}
