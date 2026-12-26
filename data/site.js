// 由 data/site.json 自动生成，请勿手改。修改后运行：python3 scripts/build_data.py
window.SITE_DATA = {
  "_说明": "本文件是站点唯一需要维护的清单：studio 为工作室信息，apps 为应用列表。页面 index.html 通过同目录的 site.js 读取（site.js 由本文件自动生成，请勿手改 site.js）。",
  "schemaVersion": 1,
  "defaultLocale": "zh-Hans",
  "supportedLocales": [
    "zh-Hans",
    "en"
  ],
  "_多语言说明": "首页支持简体中文和英文切换，默认 zh-Hans。右上角下拉框切换语言，选择记在浏览器本地。文案按语言代码存放；缺少某种语言时回退到 defaultLocale。",
  "studio": {
    "name": {
      "zh-Hans": "luojie app team",
      "en": "luojie app team"
    },
    "slogan": {
      "zh-Hans": "认真做好每一款应用",
      "en": "Made with care, every app"
    },
    "intro": {
      "zh-Hans": "我们做实用的应用，每一款都围绕用户切身需求来做。你可以在这里查看这些应用，以及它们的介绍和支持信息。",
      "en": "We make practical apps, and each one is built around what users actually need. Here you can browse these apps, along with their introductions and support information."
    },
    "contactEmail": "luojie1029@126.com",
    "_联系邮箱说明": "这一个邮箱同时是开发者邮箱、App Store Connect 账号邮箱、页面联系人邮箱和 GitHub 账号邮箱。须经用户确认后再填写；留空时页面显示占位文字。也可写在本地凭据 config/asc.credentials.json 的 accountEmail，同步时复制到这里。",
    "appStoreDeveloperUrl": ""
  },
  "ui": {
    "zh-Hans": {
      "navApps": "应用",
      "navContact": "联系我们",
      "heroCtaExplore": "浏览应用",
      "heroCtaContact": "联系我们",
      "statApps": "款应用",
      "appsEyebrow": "我们的应用",
      "appsTitle": "应用一览",
      "cardCta": "查看详情",
      "exampleBadge": "示例",
      "beliefsEyebrow": "理念",
      "beliefsTitle": "我们在意的事",
      "contactEyebrow": "联系我们",
      "contactTitle": "有问题或建议？",
      "contactSubtitle": "欢迎通过邮件与我们联系。",
      "contactEmailPending": "联系邮箱待确认",
      "navBeliefs": "理念",
      "langLabel": "语言",
      "themeToggle": "切换深浅色"
    },
    "en": {
      "navApps": "Apps",
      "navBeliefs": "Beliefs",
      "navContact": "Contact",
      "heroCtaExplore": "Browse apps",
      "heroCtaContact": "Contact us",
      "statApps": "apps",
      "appsEyebrow": "Our apps",
      "appsTitle": "All apps",
      "cardCta": "View details",
      "exampleBadge": "Example",
      "beliefsEyebrow": "Beliefs",
      "beliefsTitle": "What we care about",
      "contactEyebrow": "Contact us",
      "contactTitle": "Questions or suggestions?",
      "contactSubtitle": "Feel free to email us.",
      "contactEmailPending": "Contact email pending",
      "langLabel": "Language",
      "themeToggle": "Toggle light and dark mode"
    }
  },
  "beliefs": [
    {
      "title": {
        "zh-Hans": "专注体验",
        "en": "Focus on experience"
      },
      "desc": {
        "zh-Hans": "把常用操作做顺手，打开就能完成要做的事。",
        "en": "Make everyday actions smooth, so you can finish what you came to do."
      }
    },
    {
      "title": {
        "zh-Hans": "简洁可靠",
        "en": "Simple and reliable"
      },
      "desc": {
        "zh-Hans": "界面保持清楚，功能按实际用途来做，不堆多余步骤。",
        "en": "Keep the interface clear, and build features around their actual purpose, without extra steps."
      }
    },
    {
      "title": {
        "zh-Hans": "持续改进",
        "en": "Keep improving"
      },
      "desc": {
        "zh-Hans": "根据使用中遇到的问题继续调整，让应用更好用。",
        "en": "Keep adjusting based on problems found in use, so the apps become easier to use."
      }
    }
  ],
  "sync": {
    "appStoreConnect": {
      "enabled": true,
      "status": "synced",
      "note": "由 scripts/sync_apps.py 执行：用本地凭据（config/asc.credentials.json，已 gitignore）调用 App Store Connect API 列出应用，再用公开 iTunes Lookup 补 mzstatic 图标链接和 App Store 页面链接，写回 apps。缺少凭据时不改动数据。",
      "credentialsFile": "config/asc.credentials.json",
      "lastSyncedAt": "2026-12-26T10:28:13+08:00"
    }
  },
  "apps": [
    {
      "id": "koutuxiu",
      "isExample": false,
      "platforms": "iPhone · iPad",
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#3b82f6",
        "to": "#6366f1"
      },
      "locales": {
        "zh-Hans": {
          "name": "ps软件-图片编辑,p图神器",
          "tagline": "全能修图软件,图片制作,图片编辑,照片拼图,照片修复",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6796958147",
      "bundleId": "dian.qi.koutuxiu",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/b0/55/bb/b055bb64-61b6-aa11-83ae-f95a9dd4380f/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/ps%E8%BD%AF%E4%BB%B6-%E5%9B%BE%E7%89%87%E7%BC%96%E8%BE%91-p%E5%9B%BE%E7%A5%9E%E5%99%A8/id6796958147?uo=4",
      "order": 1,
      "siteUrl": "koutuxiu/"
    },
    {
      "id": "sydkxj",
      "isExample": false,
      "platforms": "iPhone · iPad",
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#10b981",
        "to": "#0ea5e9"
      },
      "locales": {
        "zh-Hans": {
          "name": "水印相机-时间地点和工作水印,打卡记录",
          "tagline": "时间地点水印相机打卡拍照",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6800975915",
      "bundleId": "dian.hao.sydkxj",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/aa/6d/bb/aa6dbbf2-cee4-85a9-0ab6-5e7045983b60/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E6%B0%B4%E5%8D%B0%E7%9B%B8%E6%9C%BA-%E6%97%B6%E9%97%B4%E5%9C%B0%E7%82%B9%E5%92%8C%E5%B7%A5%E4%BD%9C%E6%B0%B4%E5%8D%B0-%E6%89%93%E5%8D%A1%E8%AE%B0%E5%BD%95/id6800975915?uo=4",
      "order": 2,
      "siteUrl": "sydkxj/"
    },
    {
      "id": "sjhc",
      "isExample": false,
      "platforms": "iPhone · iPad",
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#8b5cf6",
        "to": "#ec4899"
      },
      "locales": {
        "zh-Hans": {
          "name": "手机转移换机助手-手机数据传输",
          "tagline": "资料极速互传，数据迁移专家",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6800690513",
      "bundleId": "csjf.tfef.sjhc",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/e7/98/c8/e798c898-b2aa-d07d-55ba-8aafed0ec94e/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E6%89%8B%E6%9C%BA%E8%BD%AC%E7%A7%BB%E6%8D%A2%E6%9C%BA%E5%8A%A9%E6%89%8B-%E6%89%8B%E6%9C%BA%E6%95%B0%E6%8D%AE%E4%BC%A0%E8%BE%93/id6800690513?uo=4",
      "order": 3,
      "siteUrl": "sjhc/"
    },
    {
      "id": "ywtxj",
      "isExample": false,
      "platforms": "iPhone · iPad",
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#0ea5e9",
        "to": "#14b8a6"
      },
      "locales": {
        "zh-Hans": {
          "name": "水印相机-时间地点和工作水印·",
          "tagline": "时间地点经纬度水印相机拍照打卡",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6805380189",
      "bundleId": "dian.qi.ywtxj",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/89/56/66/8956660b-90fd-664e-7687-ccc01711b0ff/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E6%B0%B4%E5%8D%B0%E7%9B%B8%E6%9C%BA-%E6%97%B6%E9%97%B4%E5%9C%B0%E7%82%B9%E5%92%8C%E5%B7%A5%E4%BD%9C%E6%B0%B4%E5%8D%B0/id6805380189?uo=4",
      "order": 4,
      "siteUrl": "ywtxj/"
    }
  ]
};
