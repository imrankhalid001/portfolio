import profile from "./profile.png";
import {
  faAppStore,
  faGithub,
  faGooglePlay,
} from "@fortawesome/free-brands-svg-icons";
import { faHSquare } from "@fortawesome/free-solid-svg-icons";

export const navigation = {
  name: "Imran",
  links: [
    {
      title: "About",
      link: "#about",
    },
    {
      title: "Projects",
      link: "#projects",
    },
    {
      title: "Contact",
      link: "#contact",
    },
    {
      title: "Links",
      link: "/links",
    },
  ],
};
export const intro = {
  title: "Hey, I'm Imran",
  description:
    "A Software Engineer specializing in building native and hybrid mobile apps. I focus on delivering high-performance, user-friendly solutions that solve real-world problems.",
  image: profile.src,
  buttons: [
    {
      title: "Contact Me",
      link: "#contact",
      isPrimary: true,
    },


    {
      title: "Resume",
      link: "https://drive.google.com/file/d/1NBp3fQXrMouftqGNhggXMpq6bUb7kErv/view?usp=sharing",
      isPrimary: false,
    },
  ],
};

export const about = {
  title: "Who I am",
  description: [
    "I graduated from COMSATS University in 2020 with a degree in Software Engineering. I kick-started my professional career as a mobile application developer at Dev Saar, then moved on to Astute Solutions, and now I’m working remotely.",
    "The tech industry is ever-evolving, and I love growing with it while continually solidifying the fundamentals. I open-source my code from a place of empathy—for future developers, teammates, and users, with accessibility always in mind. I also enjoy being part of developer communities, mentoring new developers, and supporting organizations that promote diversity in tech. I’m sharing my programming journey on Linkedin, helping people who are just getting started in the field.",
    "When I’m not programming, I focus on my hobbies, which include diary writing, doodling, meeting new people, and expanding my network.",
  ],
};


export const work = {
  title: "What I do",
  cards: [
    {
      title: "Native Mobile App Development",
      description:
        "I build high-performance native iOS apps using SwiftUI and native Android apps using Kotlin and Java, focusing on scalability, performance, and clean architecture.",
      icons: null,
    },
    {
      title: "Cross-Platform App Development",
      description:
        "I develop cross-platform mobile applications using Flutter and React Native, delivering consistent UI, smooth performance, and faster time-to-market.",
      icons: null,
    },
    {
      title: "Web Development",
      description:
        "I create fast, responsive, and SEO-friendly web applications using React, optimized for performance and modern user experience.",
      icons: null,
    },
  ],
};
// projects 

export const projects = {
  title: "Projects",
  cards: [
    {
      title: "ExecArray",
      description:
        "ExecArray is a Flutter-based event management app that simplifies the purchase or rental of event essentials like chairs, tables, tents, and more. It uses multiple APIs to provide a seamless user experience, helping users efficiently manage event logistics.",
      image: "/assets/execarray.jpg", // image path in public folder

      icons: [
        {
          icon: faGithub,
          link: "https://github.com/imrankhalid001/ExecArray",
        },
      ],
    },

    // new added
    {
      title: "PDF Converter: Image to PDF",
      description:
        "PDF Converter is a simple and efficient Android app that allows users to convert images into high-quality PDF files within seconds. Designed for quick and smooth performance, it supports multiple image selections, PDF customization, and offline conversion. Perfect for students, professionals, and everyday users who need a fast and reliable image-to-PDF solution.",
      image: "/assets/pdf_converter.png", // image path in public folder
      icons: [
        {
          icon: faGooglePlay,
          link: "https://play.google.com/store/apps/details?id=com.imidroid.imagetopdf",
        },
      ],
    },

    {
      title: "Key Car Rental",
      description:
        "Key Car Rental App offers a seamless multilingual interface for easy car rentals through search or integrated maps, along with exclusive monthly subscription benefits. Built using MVVM architecture and Kotlin for a modern UI, the app supports secure transactions with payment options like Mada Pay, Paytabs, and Hyperpay.",
      image: "/assets/fallback.png", // image path in public folder
      icons: [
        {
          icon: faGooglePlay,
          link: "https://play.google.com/store/apps/details?id=comcom.key",
        },

        {
          icon: faAppStore,
          link: "https://apps.apple.com/pk/app/key-car-rental/id1282284664",
        },
        {
          icon: faHSquare,
          link: "https://appgallery.huawei.com/#/app/C103329457",
        },

      ],
    },
    {
      title: "Weat Local Market",
      description:
        "Weat Local is a multi-vendor marketplace that empowers sellers to list items easily with API integration, Room Database, and Firebase Analytics. Developed with MVVM architecture and Kotlin, it offers features like secure payments through Stripe, authentication, and app push notifications for a modern and efficient shopping experience.",
      image: "/assets/fallback.png", // image path in public folder
      icons: [
        {
          icon: faGooglePlay,
          link: "https://play.google.com/store/apps/details?id=com.weat_local.weatbuyerside",
        },
      ],
    },
    {
      title: "Connect Plus Chat",
      description:
        "Connect Plus Chat is a real-time messaging platform built for fast, secure, and reliable communication. Supporting one-to-one and group chats, media sharing, message search, and online presence indicators, it offers a modern interface with end-to-end encryption and app push notifications for uninterrupted conversations.",
      image: "/assets/fallback.png", // image path in public folder
      icons: [
        {
          icon: faGooglePlay,
          link: "https://play.google.com/store/apps/details?id=plus.connects.chat",
        },
        {
          icon: faAppStore,
          link: "https://apps.apple.com/us/app/connect-plus-chat/id6755357830",
        },
      ],
    },
    {
      title: "Connect Plus Phone",
      description:
        "Connect Plus Phone is a business communication app designed for CRM-based teams, delivering high-quality audio and video calls, call recording, and advanced call management. Developed with a clean architecture, it integrates seamlessly with organizational workflows and provides secure internal collaboration tools for improved productivity and team connectivity.",
      image: "/assets/connect_plus_phone.png", // image path in public folder
      icons: [
        {
          icon: faGooglePlay,
          link: "https://play.google.com/store/apps/details?id=plus.connects.phone",
        },
        {
          icon: faAppStore,
          link: "https://play.google.com/store/apps/details?id=plus.connects.phone",
        },
      ],
    },


  ],
};

export const contact = {
  title: "Get in touch",
  description:
    "Coffee Chat! Please do not hesitate to schedule a meeting. Alternatively, feel free to reach out directly by email at imrankhalid696@gmail.com.",
  buttons: [
    {
      title: "Email Me",
      link: "mailto:imrankhalid696@gmail.com",
      isPrimary: true,
    },
    {
      title: "My LinkedIn",
      link: "https://www.linkedin.com/in/imran-khalid-458a59161/",
      isPrimary: false,
    },
  ],
};

// SEARCH ENGINE
export const SEO = {
  // 50 - 60 char
  title:
    "Imran Khalid | Software Engineer | Android | Flutter | Reactjs developer",
  description:
    "I create mobile apps and static websites. I graduated from Comsats university Islamabad in 2020 with a degree in Software Engineering.",
  image: profile.src,
};

export const links = {
  image: profile.src,
  title: "@ImranKhalid",
  description: "Software Engineer | Android | Flutter | Reactjs Developer",
  cards: [
    {
      title: "ExecArray",
      link: "https://github.com/imrankhalid001/ExecArray",
    },
    {
      title: "Weat Local Market",
      link: "https://play.google.com/store/apps/details?id=com.weat_local.weatbuyerside",
    },
    {
      title: "My GitHub",
      link: "https://github.com/imrankhalid001/",
    },
    {
      title: "My LinkedIn",
      link: "https://www.linkedin.com/in/imran-khalid-458a59161/",
    },
  ],
};
