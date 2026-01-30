import type { Metadata } from "next";

export const siteConfig = {
    name: "Notice Management System",
    description: "AI-powered notice management and task tracking system with automated extraction, department-based task assignment, and compliance monitoring",
    short_description: "Intelligent notice and task management platform",
    url: "https://unidash.whyankush.wtf",
    ogImage: "https://unidash.whyankush.wtf/full_logo.webp",
    profileImage: "https://unidash.whyankush.wtf/logo.webp",
    twitter: "@whyankush07",
    themeColor: "#33F9FF",
    features: {
        aiModel: "GPT-5.2-Codex",
        aiEnabled: true,
        aiFeatures: [
            "Automated notice text extraction",
            "AI-powered task generation",
            "Smart summary generation",
            "Intelligent task prioritization"
        ]
    },
    database: {
        models: ["User", "Department", "Notice", "AIExtraction", "Task", "NoticeReadReceipt", "Reminder", "ComplianceLog"],
        userRoles: ["SUPER_ADMIN", "ADMIN", "STUDENT", "STAFF", "DEPARTMENT_HEAD"],
        taskStatuses: ["TODO", "IN_PROGRESS", "COMPLETED", "MISSED"],
        taskPriorities: ["CRITICAL", "HIGH", "NORMAL"]
    }
};

export const metadata: Metadata = {
    title: {
        default: `${siteConfig.name} - AI-Powered Notice & Task Management`,
        template: `%s - ${siteConfig.name}`,
    },
    description: siteConfig.description,
    keywords: ["Notice Management", "Task Tracking", "AI Extraction", "Compliance Monitoring", "Department Management", "GPT-5.2-Codex", "Automated Task Assignment"],
    authors: [{ name: "Ankush Singh" }],
    creator: "Ankush Singh",

    metadataBase: new URL(siteConfig.url),
    alternates: {
        canonical: "/",
    },

    openGraph: {
        type: "website",
        locale: "en_US",
        url: siteConfig.url,
        title: `${siteConfig.name} - AI-Powered Notice & Task Management`,
        description: siteConfig.description,
        siteName: siteConfig.name,
        images: [{
            url: siteConfig.ogImage,
            width: 1200,
            height: 627,
            alt: siteConfig.name,
        }],
    },

    twitter: {
        card: "summary_large_image",
        creator: siteConfig.twitter,
        title: `${siteConfig.name} - AI-Powered Notice & Task Management`,
        description: siteConfig.description,
        images: [{
            url: siteConfig.ogImage,
            width: 1200,
            height: 627,
            alt: siteConfig.name,
        }],
    },

    manifest: "/site.webmanifest",

    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
};

export default siteConfig;