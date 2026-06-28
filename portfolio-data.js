// portfolio-data.js — case study content + per-project SVG art
// Stored in window.PORTFOLIO so case-studies.js can read it.

// ─── Stylized SVG art (used for cards and case study headers) ───
// Each is a "product hint" illustration — abstract but evocative of the domain.

const ART = {
  elbit: `
    <img src="uploads/Policeman.png" alt="Police investigation intelligence workstation"
         style="width:100%;height:100%;object-fit:cover;display:block;" />
  `,

  stor1: `
    <img src="uploads/fulfillment_app.png" alt="Retail fulfillment picking app — order collection screen"
         style="width:100%;height:100%;object-fit:cover;object-position:center top;display:block;" />
  `,

  pacs: `
    <img src="uploads/PACS.png" alt="PACS radiology system — dual-monitor diagnostic workstation with chest X-rays"
         style="width:100%;height:100%;object-fit:cover;display:block;" />
  `,

  stor2: `
    <img src="uploads/mapping.png" alt="stor.ai Store Mapping — aisle mapping and product hierarchy interface"
         style="width:100%;height:100%;object-fit:cover;display:block;" />
  `,

  dragon: `
    <img src="uploads/Dragontail.png" alt="Restaurant management system — order dispatch and delivery map"
         style="width:100%;height:100%;object-fit:cover;display:block;" />
  `,

  ezer: `
    <img src="uploads/Ezer.png" alt="Volunteer transportation app — passenger and driver mobile screens"
         style="width:100%;height:100%;object-fit:cover;display:block;" />
  `,

  clalit: `
    <img src="uploads/clalit_gif.gif" alt="Clalit online medical portal on laptop and mobile"
         style="width:100%;height:100%;object-fit:cover;display:block;" />
  `,

  carestream: `
    <img src="uploads/RIS-2-8635c900.png" alt="Carestream RIS scheduling interface on a radiology workstation"
         style="width:100%;height:100%;object-fit:cover;display:block;" />
  `,
};

// ─── Case study deep content ───

const PROJECTS = [
  {
    id: 'elbit',
    tag: { en: 'Defense · Security', he: 'ביטחון · סייבר' },
    title: { en: 'Police Investigation Web App', he: 'אפליקציית חקירה משטרתית' },
    meta: 'Elbit Systems · 2019–2021 · Lead Product Designer',
    summary: {
      en: 'A unified case management workspace for field detectives — replacing 6 disconnected legacy systems with one calm, evidence-centric workflow.',
      he: 'מרחב עבודה מאוחד לחקירות שדה — החליף 6 מערכות מורשת מנותקות בזרימת עבודה רגועה אחת ממוקדת ראיות.'
    },
    role: { en: 'Lead Product Designer', he: 'מעצב מוצר מוביל' },
    duration: { en: '18 months · team of 24', he: '18 חודשים · צוות 24' },
    platform: { en: 'Web · Desktop-first', he: 'ווב · דסקטופ' },
    caseStudy: {
      hero: {
        image: 'uploads/Policeman.png', year: '2019–2021',
        overview: {
          en: [
            'Elbit Systems needed a next-generation intelligence platform for law enforcement, military, and intelligence agencies across multiple countries. The existing system couldn\u2019t scale internationally.',
            'I was brought in as Lead Product Designer to redesign it from the ground up, transforming a cumbersome data tool into a platform investigators could actually rely on under pressure.'
          ],
          he: [
            'אלביט מערכות נדרשה לפלטפורמת מודיעין מהדור הבא עבור גופי אכיפת חוק, צבא ומודיעין במספר מדינות. המערכת הקיימת — שנבנתה במקור עבור משטרת סינגפור — לא יכלה להתרחב בקנה מידה בינלאומי.',
            'הובאתי כמעצב מוצר מוביל כדי לעצב אותה מחדש מהיסוד, ולהפוך כלי נתונים מסורבל לפלטפורמה שחוקרים יכולים באמת לסמוך עליה תחת לחץ.'
          ]
        },
        groups: [
          { label: { en: 'Project', he: 'פרויקט' }, items: [
            { en: 'Lead Product Designer', he: 'מעצב מוצר מוביל' },
            { en: 'Elbit Systems', he: 'אלביט מערכות' },
            { en: '18 months · 2019–2021', he: '18 חודשים · 2019–2021' }
          ] },
          { label: { en: 'Tools', he: 'כלים' }, items: [
            { en: 'Sketch', he: 'Sketch' }, { en: 'Zeplin', he: 'Zeplin' }, { en: 'Figma', he: 'Figma' }
          ] },
          { label: { en: 'Deliverables', he: 'תוצרים' }, items: [
            { en: 'UX research', he: 'מחקר UX' },
            { en: 'Information architecture', he: 'ארכיטקטורת מידע' },
            { en: 'Design system', he: 'מערכת עיצוב' },
            { en: 'Hi-fi prototypes', he: 'אבי-טיפוס ברזולוציה גבוהה' },
            { en: 'Developer handoff', he: 'מסירה למפתחים' }
          ] }
        ]
      },
      blocks: [
        {
          type: 'statement', variant: 'problem',
          label: { en: 'The Problem', he: 'הבעיה' },
          image: 'uploads/elbit_1.png',
          mediaSide: 'right',
          titleStatement: {
            en: 'Investigators were drowning in data.',
            he: 'חוקרים טבעו בנתונים.'
          },
          text: {
            en: 'The existing interface forced them to manually cross-reference multiple screens, with no clear information hierarchy and no centralized view of alerts, entities, or timelines. Cognitive load was extreme, and critical decisions were being delayed because the tool got in the way.',
            he: 'הממשק הקיים אילץ אותם להצליב מספר מסכים ידנית, ללא היררכיית מידע ברורה וללא תצוגה מרכזית להתראות, ישויות או צירי זמן. העומס הקוגניטיבי היה קיצוני — והחלטות קריטיות התעכבו כי הכלי הפריע.'
          }
        },
        {
          type: 'list',
          label: { en: 'Goals', he: 'יעדים' },
          heading: { en: 'Five goals. One redesign.', he: 'לוח מאוחד, ומה הוא היה צריך להשיג' },
          intro: {
            en: 'I redesigned the entire platform around a unified intelligence dashboard, centralizing alerts, geo-intelligence, entity timelines, and feed highlights into a single structured view. A comprehensive design system built from scratch ensured visual consistency, WCAG accessibility compliance, and scalability for future modules. The redesign had to achieve five things:',
            he: 'עיצבתי מחדש את כל הפלטפורמה סביב לוח מודיעין מאוחד, שמרכז התראות, מודיעין גאוגרפי, צירי זמן של ישויות ועדכוני פיד לתצוגה מובנית אחת. מערכת עיצוב מקיפה שנבנתה מאפס הבטיחה עקביות חזותית, עמידה בתקני נגישות WCAG ויכולת התרחבות למודולים עתידיים. העיצוב מחדש היה צריך להשיג חמישה דברים:'
          },
          items: [
            { en: 'Reduce cognitive load for investigators working under time pressure', he: 'להפחית עומס קוגניטיבי לחוקרים שעובדים תחת לחץ זמן' },
            { en: 'Consolidate fragmented workflows into a single, prioritized dashboard', he: 'לאחד זרימות עבודה מפוצלות ללוח אחד מתועדף' },
            { en: 'Build a design system that supports both the platform and future product growth', he: 'לבנות מערכת עיצוב שתומכת בפלטפורמה ובצמיחת מוצר עתידית' },
            { en: 'Meet WCAG accessibility standards for use in diverse field environments', he: 'לעמוד בתקני נגישות WCAG לשימוש בסביבות שדה מגוונות' },
            { en: 'Create a scalable solution that could be deployed across multiple countries', he: 'ליצור פתרון מתרחב שניתן לפריסה במספר מדינות' }
          ]
        },
        {
          type: 'text',
          label: { en: 'User Journey', he: 'מסע המשתמש' },
          heading: { en: 'From alert to investigation board', he: 'מהתראה ועד לוח חקירה' },
          body: {
            en: 'I mapped the end-to-end workflow of law enforcement investigators - from receiving an alert, to building an investigation board, to cross-referencing entities and generating reports. The journey revealed that investigators were context-switching between five separate tools to complete a single task. The redesign collapsed that into one continuous flow.',
            he: 'מיפיתי את זרימת העבודה מקצה לקצה של חוקרי אכיפת חוק — מקבלת התראה, דרך בניית לוח חקירה, ועד הצלבת ישויות והפקת דוחות. המסע חשף שחוקרים עברו בין חמישה כלים נפרדים כדי להשלים משימה אחת. העיצוב מחדש כיווץ זאת לזרימה רציפה אחת.'
          },
          mediaSide: 'right',
          figureHtml: {
            en: '<img src="uploads/fragmented_to_unified_workflow.png" alt="Before: fragmented workflow → After: unified dashboard" style="width:500px;max-width:100%;height:auto;display:block;border-radius:12px;">',
            he: '<img src="uploads/elbit-flow-he.svg" alt="לפני: זרימה מפוצלת → אחרי: לוח מאוחד" style="width:500px;max-width:100%;height:auto;display:block;border-radius:12px;">'
          }
        },
        {
          type: 'personas',
          label: { en: 'UX Personas', he: 'דמויות משתמש' },
          heading: { en: 'Three users, three very different needs', he: 'שלושה משתמשים, שלושה צרכים שונים מאוד' },
          intro: {
            en: 'The platform had to serve a detective in the field, an analyst buried in data, and a chief who only has minutes. I built three primary personas from the research to keep every design decision anchored to a real user.',
            he: 'הפלטפורמה הייתה צריכה לשרת חוקר בשטח, אנליסטית שקועה בנתונים, ומפקד שיש לו רק דקות. בניתי שלוש דמויות משתמש מרכזיות מתוך המחקר כדי לעגן כל החלטת עיצוב במשתמש אמיתי.'
          },
          items: [
            {
              slot: 'cs-elbit-persona-1',
              role: { en: 'Primary user', he: 'משתמש ראשי' },
              name: { en: 'Lars de Vries', he: 'לארס דה פריס' },
              meta: { en: 'Senior Detective · 44 · Serious Crime Unit', he: 'בלש בכיר · 44 · יחידת פשיעה חמורה' },
              summary: {
                en: 'The user the whole system is built for. Mid-tech comfort, juggles several complex cases at once, and needs speed and clarity above everything.',
                he: 'המשתמש שעבורו נבנתה כל המערכת. נוחות טכנולוגית בינונית, מנהל כמה תיקים מורכבים במקביל, וזקוק למהירות ובהירות מעל הכול.'
              },
              background: { en: '18 years in the Amsterdam police; specializes in organized crime and drug trafficking.', he: '18 שנים במשטרת אמסטרדם; מתמחה בפשע מאורגן וסחר בסמים.' },
              tech: { en: 'Medium — uses tools daily but is not tech-savvy.', he: 'בינונית — משתמש בכלים מדי יום אך אינו מתמצא טכנולוגית.' },
              goals: [
                { en: 'Cross-reference suspects quickly', he: 'להצליב חשודים במהירות' },
                { en: 'Build solid case evidence', he: 'לבנות ראיות תיק מוצקות' },
                { en: 'Reduce report turnaround', he: 'לקצר את זמן הפקת הדוחות' }
              ],
              pains: [
                { en: 'Switching between 5+ tools to complete one task', he: 'מעבר בין 5+ כלים כדי להשלים משימה אחת' },
                { en: 'No unified suspect timeline', he: 'אין ציר זמן מאוחד לחשודים' },
                { en: 'Data buried in spreadsheets', he: 'נתונים קבורים בגיליונות' }
              ],
              behaviours: [
                { en: 'Works long shifts', he: 'עובד משמרות ארוכות' },
                { en: 'Handles 3–5 active cases', he: 'מטפל ב-3–5 תיקים פעילים' },
                { en: 'Needs mobile access in the field', he: 'זקוק לגישה ניידת בשטח' }
              ],
              quote: { en: '“I need to see the full picture fast. Every minute in the system is a minute away from the case.”', he: '"אני צריך לראות את התמונה המלאה מהר. כל דקה במערכת היא דקה הרחק מהתיק."' }
            },
            {
              slot: 'cs-elbit-persona-2',
              role: { en: 'Power user', he: 'משתמש מתקדם' },
              name: { en: 'Fatima El-Amin', he: 'פאטמה אל-אמין' },
              meta: { en: 'Intelligence Analyst · 31 · Digital Crimes Unit', he: 'אנליסטית מודיעין · 31 · יחידת פשיעה דיגיטלית' },
              summary: {
                en: 'The power user. High tech comfort, works with massive datasets, needs advanced filtering and visual relationship mapping — and exposes usability gaps fastest.',
                he: 'המשתמשת המתקדמת. נוחות טכנולוגית גבוהה, עובדת עם מערכי נתונים עצומים, זקוקה לסינון מתקדם ומיפוי קשרים חזותי — וחושפת פערי שמישות מהר מכולם.'
              },
              background: { en: '6 years in analysis; data-driven; former university researcher.', he: '6 שנים בניתוח; מונחית-נתונים; חוקרת אוניברסיטה לשעבר.' },
              tech: { en: 'High — a power user who expects advanced filtering and export.', he: 'גבוהה — משתמשת מתקדמת שמצפה לסינון וייצוא מתקדמים.' },
              goals: [
                { en: 'Map entity relationships accurately', he: 'למפות קשרי ישויות במדויק' },
                { en: 'Detect patterns across datasets', he: 'לזהות דפוסים בין מערכי נתונים' },
                { en: 'Produce clear intelligence reports', he: 'להפיק דוחות מודיעין ברורים' }
              ],
              pains: [
                { en: 'Cluttered UI makes it hard to prioritize alerts', he: 'ממשק עמוס מקשה על תיעדוף התראות' },
                { en: 'No visual network graph', he: 'אין גרף רשת חזותי' },
                { en: 'Slow load times with large datasets', he: 'זמני טעינה איטיים עם מערכי נתונים גדולים' }
              ],
              behaviours: [
                { en: 'Sits at a desk all day', he: 'יושבת ליד שולחן כל היום' },
                { en: 'Works with 10,000+ records', he: 'עובדת עם 10,000+ רשומות' },
                { en: 'Writes briefs for senior command', he: 'כותבת תדריכים לפיקוד הבכיר' }
              ],
              quote: { en: '“The data is all there. The problem is the system makes it invisible.”', he: '"כל הנתונים שם. הבעיה היא שהמערכת הופכת אותם לבלתי נראים."' }
            },
            {
              slot: 'cs-elbit-persona-3',
              role: { en: 'Decision-maker', he: 'מקבל ההחלטות' },
              name: { en: 'Pieter van den Berg', he: 'פיטר ואן דן ברג' },
              meta: { en: 'Chief Inspector · 52 · Investigation Division', he: 'פקד ראשי · 52 · אגף חקירות' },
              summary: {
                en: 'The decision-maker. Low–medium tech comfort, needs a high-level dashboard and short sessions — the stakeholder whose sign-off matters.',
                he: 'מקבל ההחלטות. נוחות טכנולוגית נמוכה–בינונית, זקוק ללוח מחוונים ברמה גבוהה ולסשנים קצרים — בעל העניין שאישורו קובע.'
              },
              background: { en: '25 years in service; manages 12 investigators; reports to command.', he: '25 שנות שירות; מנהל 12 חוקרים; מדווח לפיקוד.' },
              tech: { en: 'Low–medium — needs a simple overview, not granular detail.', he: 'נמוכה–בינונית — זקוק לסקירה פשוטה, לא לפירוט גרעיני.' },
              goals: [
                { en: 'Monitor team workload', he: 'לנטר את עומס הצוות' },
                { en: 'Track case progress', he: 'לעקוב אחר התקדמות תיקים' },
                { en: 'Catch critical alerts before they escalate', he: 'לתפוס התראות קריטיות לפני שהן מסלימות' }
              ],
              pains: [
                { en: 'No high-level dashboard', he: 'אין לוח מחוונים ברמה גבוהה' },
                { en: 'Forced to dig into individual cases for status', he: 'נאלץ לחפור בתיקים בודדים לסטטוס' },
                { en: 'Alert fatigue from unfiltered notifications', he: 'עייפות התראות מהתראות לא מסוננות' }
              ],
              behaviours: [
                { en: 'Short sessions', he: 'סשנים קצרים' },
                { en: 'Needs a daily briefing view', he: 'זקוק לתצוגת תדריך יומי' },
                { en: 'Approves key investigative decisions', he: 'מאשר החלטות חקירה מרכזיות' }
              ],
              quote: { en: '“I don’t have time to learn a new system. I need the information, not the interface.”', he: '"אין לי זמן ללמוד מערכת חדשה. אני צריך את המידע, לא את הממשק."' }
            }
          ]
        },

        {
          type: 'text',
          label: { en: 'Wireframes', he: 'אבי-טיפוס סכמטיים' },
          heading: { en: 'Context first, details second', he: 'הקשר קודם, פרטים אחר כך' },
          body: {
            en: 'I started with low-fidelity wireframes to test information hierarchy and navigation structure with investigators. The first rounds surfaced a key insight: users needed to see the full case context before drilling into details - not the other way around. This reversed the original navigation model and became the structural foundation of the redesign.',
            he: 'התחלתי באבי-טיפוס ברזולוציה נמוכה כדי לבחון היררכיית מידע ומבנה ניווט עם חוקרים. הסבבים הראשונים חשפו תובנה מרכזית: המשתמשים היו צריכים לראות את הקשר התיק המלא לפני צלילה לפרטים — ולא להפך. זה הפך את מודל הניווט המקורי והפך לבסיס המבני של העיצוב מחדש.'
          },
          mediaSide: 'right',
          slot: 'cs-elbit-wireframes',
          slotSrc: 'uploads/Gemini_Generated_Image_g5kp2g5kp2g5kp2g.png',
          slotFit: 'contain',
          slotStyle: 'display:block;width:500px;max-width:100%;height:260px;',
          gallery: [
            { id: 'cs-elbit-wireframes', src: 'uploads/Gemini_Generated_Image_g5kp2g5kp2g5kp2g.png' },
            { id: 'cs-elbit-wireframes-2', src: 'uploads/Gemini_Generated_Image_jwzvurjwzvurjwzv.png' },
            { id: 'cs-elbit-wireframes-4', src: 'uploads/Gemini_Generated_Image_nss97znss97znss9.png' },
            { id: 'cs-elbit-wireframes-5', src: 'uploads/Gemini_Generated_Image_veenxpveenxpveen.png' },
            { id: 'cs-elbit-wireframes-6', src: 'uploads/Gemini_Generated_Image_6ieksh6ieksh6iek.png' },
            { id: 'cs-elbit-wireframes-7', src: 'uploads/Gemini_Generated_Image_gkrklcgkrklcgkrk.png' },
            { id: 'cs-elbit-wireframes-3', src: 'uploads/Gemini_Generated_Image_9a38w79a38w79a38.png' },
            { id: 'cs-elbit-wireframes-8' }
          ],
          galleryStyle: 'width:500px;max-width:100%;height:260px;margin:0;'
        },
        {
          type: 'text',
          label: { en: 'UI Design', he: 'עיצוב ממשק' },
          heading: { en: 'A modular board, and a design system from scratch', he: 'לוח מודולרי, ומערכת עיצוב מאפס' },
          body: {
            en: 'The final design featured a centralized investigation board with modular panels for alerts, entity timelines, geo-intelligence, and communication analysis. I built a full design system from scratch - a high-contrast color palette, a defined alert priority hierarchy, accessible typography, and a modular component library. The system was built to support field-use conditions and adhere to WCAG 2.1 standards throughout.',
            he: 'העיצוב הסופי כלל לוח חקירה מרכזי עם פאנלים מודולריים להתראות, צירי זמן של ישויות, מודיעין גאוגרפי וניתוח תקשורת. בניתי מערכת עיצוב שלמה מאפס — פלטת צבעים בניגודיות גבוהה, היררכיית עדיפות התראות מוגדרת, טיפוגרפיה נגישה וספריית רכיבים מודולרית. המערכת נבנתה לתמוך בתנאי שימוש בשטח ולעמוד בתקני WCAG 2.1 לכל אורכה.'
          },
          embed: {
            src: 'https://embed.figma.com/proto/rErf0aJ52Zcjfwwwf8rbv5/Intelligence-KMAR---MASS?node-id=154-215762&viewport=-1779%2C-2029%2C0.37&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=0%3A2&page-id=0%3A1&embed-host=share',
            caption: { en: 'Interactive prototype — click through the unified intelligence dashboard.', he: 'אב-טיפוס אינטראקטיבי — לחצו לעבור בין מסכי לוח המודיעין המאוחד.' }
          }
        },
        {
          type: 'text',
          label: { en: 'Design System', he: 'מערכת עיצוב' },
          heading: { en: 'A component library, built in Sketch', he: 'ספריית רכיבים, נבנתה ב-Sketch' },
          body: {
            en: 'I created the design system in Sketch as a shared library - color and text styles with overrides, and a documented component set covering inputs, search, navigation, status chips, cards, and calendars. Every component shipped with defined states, so new screens could be assembled in hours instead of days, and developers always had a single source of truth for spacing, color tokens, and behavior.',
            he: 'בניתי את מערכת העיצוב ב-Sketch כספרייה משותפת — סגנונות צבע וטקסט, סימבולים מקוננים עם overrides, וסט רכיבים מתועד הכולל שדות קלט, חיפוש, ניווט, צ\'יפים של סטטוס, כרטיסים ולוחות שנה. כל רכיב נמסר עם וריאנט בהיר וכהה ומצבים מוגדרים, כך שמסכים חדשים הורכבו בשעות במקום ימים, ולמפתחים היה תמיד מקור אמת אחד למרווחים, לטוקני צבע ולהתנהגות.'
          },
          leadStyle: 'max-width: 600px',
          mediaSide: 'right',
          slot: 'cs-elbit-ds-1',
          slotSrc: 'uploads/elbit_ui_kit.png',
          slotFit: 'contain',
          slotStyle: 'display:block;width:600px;max-width:100%;height:336px;margin-top:48px;',
          wrapStyle: 'padding: 0px 509px 50px;'
        },

        {
          type: 'results',
          label: { en: 'Business Impact', he: 'השפעה עסקית' },
          statement: {
            en: 'Measurable gains in speed, accessibility, and scale.<br>Deployed across national agencies in multiple countries.',
            he: 'רווחים מדידים במהירות, נגישות וקנה מידה — בפריסה ברמת סוכנויות לאומיות.'
          },
          body: {
            en: 'The unified dashboard eliminated context switching across five tools. By centralizing alerts, geo-intelligence, entity timelines, and feed highlights into one view  -and using a streamlined information hierarchy that removed unnecessary decisions - investigators could reach critical insights faster.',
            he: 'הלוח המאוחד ביטל את החלפת ההקשר בין חמישה כלים. על ידי ריכוז התראות, מודיעין גאוגרפי, צירי זמן של ישויות ועדכוני פיד לתצוגה אחת — ושימוש בהיררכיית מידע מזוקקת שהסירה החלטות מיותרות — חוקרים הגיעו לתובנות קריטיות מהר יותר.'
          },
          comparison: {
            leftLabel: { en: 'Before — Fragmented Workflow', he: 'לפני — זרימה מפוצלת' },
            leftItems: [
              { en: 'Alert System', he: 'מערכת התראות' },
              { en: 'Investigation Board', he: 'לוח חקירה' },
              { en: 'Entity Cross-Reference', he: 'הצלבת ישויות' },
              { en: 'Report Generator', he: 'מחולל דוחות' },
              { en: 'Communication Log', he: 'יומן תקשורת' }
            ],
            rightLabel: { en: 'After — Unified Dashboard', he: 'אחרי — לוח מאוחד' },
            metric: { en: '25% faster alert response time', he: '25% זמן תגובה מהיר יותר להתראות' }
          },
          metrics: [
            { value: '25%', label: { en: 'reduction in critical alert response time — less time navigating tools, more time analyzing threats', he: 'הפחתה בזמן התגובה להתראות קריטיות — פחות זמן בניווט בין כלים, יותר זמן בניתוח איומים' } },
            { value: 'WCAG 2.1', label: { en: 'full accessibility compliance — a first in this product category', he: 'עמידה מלאה בנגישות — תקדים בקטגוריית המוצר' } },
            { value: '5 → 1', label: { en: 'fragmented tools collapsed into one continuous workflow', he: 'כלים מפוצלים אוחדו לזרימת עבודה אחת' } }
          ],
          items: [
            { en: 'Significant reduction in cognitive load through a clear visual hierarchy and unified dashboard', he: 'הפחתה משמעותית בעומס הקוגניטיבי באמצעות היררכיה חזותית ברורה ולוח מאוחד' },
            { en: 'Design system adopted as the foundation for future platform modules', he: 'מערכת העיצוב אומצה כבסיס למודולים עתידיים של הפלטפורמה' },
            { en: 'Platform successfully scaled for deployment across multiple international agencies', he: 'הפלטפורמה הותאמה בהצלחה לפריסה במספר סוכנויות בינלאומיות' }
          ]
        },
        {
          type: 'reflection',
          label: { en: 'Learnings & Next Steps', he: 'לקחים וצעדים הבאים' },
          heading: { en: 'Removing every unnecessary decision from the path', he: 'להסיר כל החלטה מיותרת מהדרך' },
          blocks: [
            { title: { en: 'The biggest lesson', he: 'הלקח הגדול' }, body: { en: 'Good design in high-stakes environments isn\u2019t about aesthetics - it\u2019s about removing every unnecessary decision from the user\u2019s path. Investing in a modular design system in month two saved weeks of work across months twelve through eighteen.', he: 'עיצוב טוב בסביבות בסיכון גבוה אינו עניין של אסתטיקה — אלא הסרת כל החלטה מיותרת מדרכו של המשתמש. השקעה במערכת עיצוב מודולרית כבר בחודש השני חסכה שבועות של עבודה בחודשים שתים-עשרה עד שמונה-עשרה.' } },

          ]
        }
      ]
    },
    sections: [
      {
        heading: { en: 'The problem', he: 'הבעיה' },
        body: {
          en: 'Detectives logged into six separate systems to work a single case. Evidence lived in one place, suspects in another, timelines in a third. Context-switching cost time on every report — time the field couldn\'t afford.',
          he: 'חוקרים נכנסו לשש מערכות נפרדות כדי לעבוד על תיק אחד. הראיות במקום אחד, חשודים באחר, צירי זמן בשלישי. החלפת ההקשר עלתה זמן בכל דו"ח — זמן שאי-אפשר לבזבז בשטח.'
        }
      },
      {
        heading: { en: 'Approach', he: 'גישה' },
        body: {
          en: 'Eight weeks of ride-alongs and shadowing in three precincts. We mapped the real workflow — not the one in the spec — and discovered the unit of work was never a "form," it was a person, a location, or a piece of evidence. The whole IA pivoted around that.',
          he: 'שמונה שבועות של ליווי וצפייה בשלוש תחנות. מיפינו את הזרימה האמיתית — לא את זו שבמסמך — וגילינו שיחידת העבודה לעולם אינה "טופס", אלא אדם, מקום או ראיה. כל ארכיטקטורת המידע סובבה סביב זה.'
        }
      },
      {
        heading: { en: 'Outcome', he: 'תוצאה' },
        body: {
          en: 'Report-completion time dropped 40%. Time-to-first-action on new cases dropped 63%. Adoption hit 92% within two months of pilot rollout — the first Elbit-civilian system to clear that bar.',
          he: 'זמן השלמת דו"ח ירד ב-40%. זמן עד לפעולה ראשונה בתיקים חדשים ירד ב-63%. האימוץ הגיע ל-92% תוך חודשיים מההשקה — המערכת האזרחית הראשונה של אלביט שעברה את הרף.'
        }
      }
    ]
  },
  {
    id: 'stor1',
    tag: { en: 'Retail · Mobile', he: 'קמעונאות · מובייל' },
    title: { en: 'stor.ai: Retail Fulfillment App', he: 'stor.ai: אפליקציית מילוי הזמנות' },
    meta: 'Stor.ai · 2021 · Product Designer',
    summary: {
      en: 'A hand-held picking app for grocery store associates, optimized for one-handed use, gloves, and constant motion through aisles.',
      he: 'אפליקציית ליקוט ידנית לעובדי סופרמרקטים, מותאמת לשימוש ביד אחת, כפפות, ותנועה מתמדת במעברים.'
    },
    role: { en: 'Lead Product Designer', he: 'מעצב מוצר מוביל' },
    duration: { en: '5 months · 2021', he: '5 חודשים · 2021' },
    platform: { en: 'Zebra · Handheld', he: 'Zebra · מכשיר כף יד' },
    caseStudy: {
      hero: {
        image: 'uploads/fulfillment_app_2-8801be12.png',
        year: '2021',
        overview: {
          en: [
            'As Lead Product Designer at stor.ai, I led the end-to-end UX/UI design of the Retail Fulfillment App - a mobile application for Zebra devices that empowers store associates to complete customer orders efficiently and accurately.',
            'My core challenge was transforming a legacy, hardware-dependent system into a seamless, high-velocity operational experience - redesigning the interface orientation, eliminating external accessories, and enabling one-handed operation for maximum store-floor efficiency.'
          ],
          he: [
            'כמעצב מוצר מוביל ב-stor.ai, הובלתי את עיצוב ה-UX/UI מקצה לקצה של אפליקציית מילוי ההזמנות — אפליקציה למכשירי Zebra שמאפשרת לעובדי החנות להשלים הזמנות לקוחות ביעילות ובדיוק.',
            'האתגר המרכזי שלי היה להפוך מערכת מורשת תלוית-חומרה לחוויה תפעולית חלקה ומהירה — עיצוב מחדש של כיוון הממשק, ביטול אביזרים חיצוניים, ואפשור הפעלה ביד אחת למקסימום יעילות ברצפת החנות.'
          ]
        },
        groups: [
          { label: { en: 'Project', he: 'פרויקט' }, items: [
            { en: 'Lead Product Designer', he: 'מעצב מוצר מוביל' },
            { en: 'Stor.ai', he: 'Stor.ai' },
            { en: '5 months · 2021', he: '5 חודשים · 2021' }
          ] },
          { label: { en: 'Tools', he: 'כלים' }, items: [
            { en: 'Figma', he: 'Figma' }, { en: 'Zebra Mobile Devices', he: 'מכשירי Zebra' }
          ] },
          { label: { en: 'Deliverables', he: 'תוצרים' }, items: [
            { en: 'UX research', he: 'מחקר UX' },
            { en: 'User flows', he: 'זרימות משתמש' },
            { en: 'Wireframes', he: 'אבי-טיפוס סכמטיים' },
            { en: 'Hi-fi prototypes', he: 'אבי-טיפוס ברזולוציה גבוהה' },
            { en: 'Usability testing', he: 'בדיקות שמישות' },
            { en: 'Developer handoff', he: 'מסירה למפתחים' }
          ] }
        ]
      },
      blocks: [
        {
          type: 'statement', variant: 'problem',
          label: { en: 'The Problem', he: 'הבעיה' },
          heading: { en: 'Built for landscape, used in one hand', he: 'תוכנן לרוחב, הופעל ביד אחת' },
          slot: 'cs-stor1-problem',
          mediaSide: 'right',
          gallery: [
            { id: 'cs-stor1-problem' },
            { id: 'cs-stor1-problem-2' },
            { id: 'cs-stor1-problem-3' }
          ],
          text: {
            en: 'The existing fulfillment app was built around a horizontal interface that was physically awkward on narrow mobile devices. Pickers relied on external Bluetooth scanners and wrist mounts - hardware that failed, got lost, and created constant downtime. The system supported only single-picker workflows, offered no batch or zone picking, and allowed just one substitution per unavailable item.',
            he: 'אפליקציית מילוי ההזמנות הקיימת נבנתה סביב ממשק אופקי שהיה מסורבל פיזית על מכשירים ניידים צרים. הליקוטרים הסתמכו על סורקי Bluetooth חיצוניים ומתקני פרק יד — חומרה שנכשלה, אבדה ויצרה השבתות מתמשכות. המערכת תמכה רק בזרימות עבודה של ליקוטר יחיד, לא הציעה ליקוט באצווה או באזורים, ואיפשרה רק החלפה אחת לכל פריט חסר.'
          }
        },
        {
          type: 'text',
          label: { en: 'The Solution', he: 'הפתרון' },
          heading: { en: 'From landscape to one-handed portrait', he: 'מאופקי לאנכי ביד אחת' },
          body: {
            en: 'I redesigned the interface from landscape to portrait, eliminating the need for all external hardware. The vertical layout matched natural picker movements, enabled direct barcode scanning through the Zebra device, supported real-time alerts, and allowed one-handed operation throughout a full shift. New workflows were designed for zone and batch picking, and flexible substitution handling replaced the rigid one-item limit.',
            he: 'עיצבתי מחדש את הממשק מאופקי לאנכי, וביטלתי את הצורך בכל החומרה החיצונית. הפריסה האנכית התאימה לתנועות הטבעיות של הליקוטר, איפשרה סריקת ברקוד ישירה דרך מכשיר ה-Zebra, תמכה בהתראות בזמן אמת, ואיפשרה הפעלה ביד אחת לאורך משמרת שלמה. זרימות עבודה חדשות תוכננו לליקוט באזורים ובאצווה, וטיפול גמיש בהחלפות החליף את מגבלת הפריט הבודד הנוקשה.'
          },
          leadStyle: 'max-width: 600px',
          mediaSide: 'left',
          slot: 'cs-stor1-solution',
          gallery: [
            { id: 'cs-stor1-solution' },
            { id: 'cs-stor1-solution-2', src: 'screenshots/stor1-order-list.png' },
            { id: 'cs-stor1-solution-3' }
          ]
        },
        {
          type: 'list',
          label: { en: 'Goals', he: 'יעדים' },
          heading: { en: 'What the redesign had to achieve', he: 'מה העיצוב מחדש היה צריך להשיג' },
          items: [
            { en: 'Eliminate reliance on external Bluetooth scanners and wrist mounts', he: 'לבטל את התלות בסורקי Bluetooth ומתקני פרק יד חיצוניים' },
            { en: 'Redesign the interface for one-handed operation on Zebra mobile devices', he: 'לעצב מחדש את הממשק להפעלה ביד אחת על מכשירי Zebra' },
            { en: 'Reduce cognitive load through a clear information hierarchy on product cards', he: 'להפחית עומס קוגניטיבי באמצעות היררכיית מידע ברורה בכרטיסי מוצר' },
            { en: 'Support zone picking, batch picking and multi-picker workflows', he: 'לתמוך בליקוט באזורים, באצווה ובזרימות רב-ליקוטר' },
            { en: 'Reduce picker training time through a more intuitive vertical UI', he: 'לקצר את זמן ההכשרה באמצעות ממשק אנכי אינטואיטיבי יותר' },
            { en: 'Improve substitution handling flexibility for out-of-stock scenarios', he: 'לשפר את גמישות הטיפול בהחלפות בתרחישי חוסר במלאי' }
          ]
        },
        {
          type: 'text',
          label: { en: 'User Journey', he: 'מסע המשתמש' },
          heading: { en: 'One continuous flow across a full shift', he: 'זרימה רציפה אחת לאורך משמרת שלמה' },
          body: {
            en: 'I mapped the end-to-end journey of a store picker across a full shift - from logging in and selecting a role, to receiving orders, scanning products, handling substitutions, and confirming dispatch.\nThe journey revealed three critical friction points: pickers held the device in one hand while scanning with an external scanner in the other; the horizontal layout forced constant scrolling to see product details; and substitution decisions required navigating out of the current order entirely.\nThe redesigned journey collapsed all of these into a single continuous vertical flow - scan, confirm, substitute, and complete, all without leaving the active order screen.',
            he: 'מיפיתי את המסע מקצה לקצה של ליקוטר חנות לאורך משמרת שלמה — מהתחברות ובחירת תפקיד, דרך קבלת הזמנות, סריקת מוצרים, טיפול בהחלפות ואישור משלוח. המסע חשף שלוש נקודות חיכוך קריטיות: הליקוטרים החזיקו את המכשיר ביד אחת וסרקו עם סורק חיצוני בשנייה; הפריסה האופקית אילצה גלילה מתמדת כדי לראות פרטי מוצר; והחלטות החלפה דרשו יציאה מההזמנה הנוכחית לחלוטין. המסע המעוצב מחדש כיווץ את כל אלה לזרימה אנכית רציפה אחת — לסרוק, לאשר, להחליף ולהשלים, הכול בלי לצאת ממסך ההזמנה הפעיל.'
          },
          slot: 'cs-stor1-journey',
          mediaSide: 'right',
          slotStyle: 'display:block;width:500px;max-width:100%;height:400px;',
          figureHtml: {
            en: '<img src="uploads/02.png" alt="Legacy landscape UI vs Redesigned portrait UI on Zebra device" style="width:100%;height:346px;display:block;border-radius:12px;">',
            he: '<img src="uploads/02.png" alt="ממשק אופקי ישן לעומת ממשק אנכי מעוצב מחדש במכשיר Zebra" style="width:100%;height:346px;display:block;border-radius:12px;">'
          }
        },

        {
          type: 'text',
          label: { en: 'Wireframes', he: 'אבי-טיפוס סכמטיים' },
          heading: { en: 'Testing the model before committing to vertical', he: 'בחינת המודל לפני התחייבות לאנכי' },
          body: {
            en: 'I started with low-fidelity wireframes to test the core navigation model before committing to the vertical direction. Early wireframes explored how product cards should surface quantity, barcode, substitution status, and action buttons within the constraints of a 5-inch Zebra screen. \nA key decision was the role-selection screen at login - store managers and pickers needed different workflows from the same device. I tested three navigation models before landing on a role-based entry point that set the correct context without adding steps to the picking flow.',
            he: 'התחלתי באבי-טיפוס ברזולוציה נמוכה כדי לבחון את מודל הניווט המרכזי לפני התחייבות לכיוון האנכי. אבי-טיפוס מוקדמים בחנו כיצד כרטיסי מוצר צריכים להציג כמות, ברקוד, סטטוס החלפה וכפתורי פעולה בתוך מגבלות מסך Zebra של 5 אינץ\u2019. החלטה מרכזית הייתה מסך בחירת התפקיד בהתחברות — מנהלי חנות וליקוטרים נזקקו לזרימות שונות מאותו מכשיר. בחנתי שלושה מודלי ניווט לפני שהגעתי לנקודת כניסה מבוססת-תפקיד שקבעה את ההקשר הנכון בלי להוסיף צעדים לזרימת הליקוט.'
          },
          slot: 'cs-stor1-wireframes',
          slotStyle: 'display:block;width:100%;height:auto;margin-top:48px;',
          mediaSide: 'left',
          figureHtml: {
            en: '<img src="uploads/Gemini_Generated_Image_pacy8pacy8pacy8p (1).png" alt="Wireframe evolution: landscape prototype to vertical iteration to final design" style="width:100%;height:auto;display:block;border-radius:12px;">',
            he: '<img src="uploads/Gemini_Generated_Image_pacy8pacy8pacy8p (1).png" alt="אבולוציית אבי-טיפוס: מאופקי לאנכי לעיצוב סופי" style="width:100%;height:auto;display:block;border-radius:12px;">'
          }
        },

        {
          type: 'text',
          label: { en: 'UI Design', he: 'עיצוב ממשק' },
          heading: { en: 'Visual system built for speed and clarity', he: 'מערכת חזותית שנבנתה למהירות ובהירות' },
          body: {
            en: 'The final UI was built around the vertical scroll paradigm with enhanced product cards as the core building block. Each card surfaced product image, name, barcode, required quantity, and fulfillment status with a clear visual hierarchy - critical information first, actions below.\nStatus indicators used a consistent color system: green for completed, orange for on-hold, red for substitution required. The tab bar at the top (New, On Hold, Complete) gave pickers an at-a-glance view of their workload without leaving the active screen.\nThe design system built for this product was later used as the visual foundation for the CRM Store Mapping module, ensuring consistency across the entire stor.ai platform.',
            he: 'ממשק המשתמש הסופי נבנה סביב פרדיגמת הגלילה האנכית עם כרטיסי מוצר משופרים כאבן הבניין המרכזית. כל כרטיס הציג תמונת מוצר, שם, ברקוד, כמות נדרשת וסטטוס מילוי בהיררכיה חזותית ברורה — מידע קריטי קודם, פעולות מתחת.\nמחווני סטטוס השתמשו במערכת צבעים עקבית: ירוק להשלמה, כתום להמתנה, אדום להחלפה נדרשת. שורת הטאבים בראש (חדש, בהמתנה, הושלם) נתנה לליקוטרים מבט-על על עומס העבודה שלהם בלי לעזוב את המסך הפעיל.\nמערכת העיצוב שנבנתה למוצר זה שימשה מאוחר יותר כבסיס החזותי למודול מיפוי החנות ב-CRM, תוך הבטחת עקביות לאורך כל פלטפורמת stor.ai.'
          },
          embed: {
            variant: 'phone',
            layout: 'side',
            src: 'https://embed.figma.com/proto/mTIA7NV9UQBJQrpiC982PB/Mockup-movie?node-id=153-4223&viewport=-9143%2C266%2C0.25&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1203%3A208308&page-id=137%3A2&embed-host=share',
            width: 452,
            height: 923
          }
        },

        {
          type: 'results',
          label: { en: 'Business Impact', he: 'השפעה עסקית' },
          statement: {
            en: 'A faster, hardware-free workflow — measurable gains in activation time, abandonment and operational cost.',
            he: 'זרימת עבודה מהירה יותר וללא חומרה — רווחים מדידים בזמן ההפעלה, בנטישה ובעלות התפעולית.'
          },
          metrics: [
            { value: '37%', label: { en: 'reduction in order activation time after the vertical redesign', he: 'הפחתה בזמן הפעלת ההזמנה לאחר העיצוב האנכי מחדש' } },
            { value: '5%', label: { en: 'reduction in cart abandonment from improved substitution handling', he: 'הפחתה בנטישת עגלה הודות לטיפול משופר בהחלפות' } },
            { value: '0', label: { en: 'external devices — wrist mounts and Bluetooth scanners removed', he: 'מכשירים חיצוניים — מתקני פרק יד וסורקי Bluetooth הוסרו' } }
          ],
          items: [
            { en: 'Reduced picker onboarding time through a more intuitive interface with a lower learning curve', he: 'קיצור זמן ההכשרה של ליקוטרים באמצעות ממשק אינטואיטיבי יותר עם עקומת למידה נמוכה' },
            { en: 'Design system adopted as the foundation for the CRM Store Mapping module, cutting design and dev time for later features', he: 'מערכת העיצוב אומצה כבסיס למודול מיפוי החנות ב-CRM, וצמצמה זמן עיצוב ופיתוח לפיצ\u2019רים מאוחרים' },
            { en: 'Vertical, one-handed workflow operable through a full shift without putting the device down', he: 'זרימת עבודה אנכית ביד אחת, ניתנת להפעלה לאורך משמרת שלמה בלי להניח את המכשיר' }
          ]
        },

      ]
    },
    sections: [
      {
        heading: { en: 'The constraint', he: 'אילוץ' },
        body: {
          en: 'Pickers wear gloves, push carts, and scan with one hand. Buttons under 56px got missed. Anything off-thumb caused dropped scans. We designed the entire UI to be operable inside a 320px-wide vertical strip on the right edge of the screen.',
          he: 'הליקוטרים עובדים עם כפפות, דוחפים עגלות, וסורקים ביד אחת. כפתורים מתחת ל-56px לא נלחצו. כל מה שמחוץ לטווח האגודל גרם לסריקות חסרות. עיצבנו את כל המסך כך שיהיה ניתן להפעלה ברצועה אנכית בצד ימין של 320px.'
        }
      },
      {
        heading: { en: 'Result', he: 'תוצאה' },
        body: {
          en: 'Pick rate up 28%. Mis-picks down 45%. The "swipe to skip" gesture — born from observing pickers move past out-of-stock items with their wrists — became the most-used interaction in the app.',
          he: 'קצב הליקוט עלה ב-28%. ליקוטים שגויים ירדו ב-45%. מחוות ה"החלקה לדילוג" — שנולדה מצפייה בעובדים מדלגים על פריטים חסרים עם הפרק — הפכה לאינטראקציה השימושית ביותר באפליקציה.'
        }
      }
    ]
  },
  {
    id: 'pacs',
    tag: { en: 'Health Tech · SaaS', he: 'בריאות · SaaS' },
    title: { en: 'PACS Radiology System', he: 'מערכת רדיולוגיה PACS' },
    meta: 'Philips · Algotec · 2015 · Lead Product Designer',
    summary: {
      en: 'A diagnostic imaging workstation used by radiologists to read CT, MRI, and X-ray studies. Every pixel mattered — literal lives depended on contrast.',
      he: 'תחנת עבודה להדמיה אבחנתית בשימוש רדיולוגים לקריאת CT, MRI וצילומי רנטגן. כל פיקסל חשוב — חיים תלויים בניגודיות.'
    },
    role: { en: 'Lead Product Designer', he: 'מעצב מוצר מוביל' },
    duration: { en: '2+ years · clinical partner sites', he: 'מעל שנתיים · אתרי שותפים קליניים' },
    platform: { en: 'Desktop · 4K medical-grade displays', he: 'דסקטופ · צגי 4K רפואיים' },
    caseStudy: {
      hero: {
        year: '2015',
        image: 'screenshots/pacs-hero.png',
        overview: {
          en: [
            'Radiologists using this system completed 80 to 120 studies per day. Every extra click, every app switch, every layout that didn\u2019t adapt to their workflow added friction with direct clinical consequences.',
            'My job was to redesign the system so it adapted to them, not the other way around.'
          ],
          he: [
            'רדיולוגים שהשתמשו במערכת זו השלימו 80 עד 120 בדיקות ביום. כל קליק מיותר, כל החלפת אפליקציה, כל פריסה שלא הותאמה לזרימת העבודה שלהם הוסיפה חיכוך עם השלכות קליניות ישירות.',
            'המשימה שלי הייתה לעצב מחדש את המערכת כך שתתאים אליהם, ולא להפך.'
          ]
        },
        groups: [
          { label: { en: 'Project', he: 'פרויקט' }, items: [
            { en: 'Lead Product Designer', he: 'מעצב מוצר מוביל' },
            { en: 'Puzzlehead Studio · Algotec (Philips partner)', he: 'Puzzlehead Studio · אלגוטק (שותפת Philips)' },
            { en: '2015', he: '2015' }
          ] },
          { label: { en: 'Tools', he: 'כלים' }, items: [
            { en: 'Sketch', he: 'Sketch' }, { en: 'Zeplin', he: 'Zeplin' }
          ] },
          { label: { en: 'Deliverables', he: 'תוצרים' }, items: [
            { en: 'UX research', he: 'מחקר UX' },
            { en: 'User interviews', he: 'ראיונות משתמשים' },
            { en: 'Field observations', he: 'תצפיות שדה' },
            { en: 'Wireframes', he: 'אבי-טיפוס סכמטיים' },
            { en: 'Hi-fi prototypes', he: 'אבי-טיפוס ברזולוציה גבוהה' },
            { en: 'Usability testing', he: 'בדיקות שמישות' },
            { en: 'Design system', he: 'מערכת עיצוב' },
            { en: 'Developer handoff', he: 'מסירה למפתחים' }
          ] }
        ]
      },
      blocks: [
        {
          type: 'statement', variant: 'problem',
          label: { en: 'The Problem', he: 'הבעיה' },
          heading: { en: 'An interface that ignored the workflow', he: 'ממשק שהתעלם מזרימת העבודה' },
          slot: 'cs-pacs-problem',
          text: {
            en: 'Radiologists were working with an interface that hadn\u2019t been designed around their actual workflow. Navigation between images and patient data required multiple manual steps. There was no support for AI-assisted diagnostics or real-time colleague consultation, and users switched between several external applications throughout a single reporting session — increasing fatigue and error risk. Customisation was minimal: layouts, shortcuts and reporting templates were effectively fixed.',
            he: 'הרדיולוגים עבדו עם ממשק שלא תוכנן סביב זרימת העבודה האמיתית שלהם. הניווט בין תמונות לנתוני מטופל דרש מספר צעדים ידניים. לא הייתה תמיכה באבחון בסיוע AI או בהתייעצות עם עמיתים בזמן אמת, והמשתמשים עברו בין כמה אפליקציות חיצוניות במהלך מפגש דיווח יחיד — מה שהגביר עייפות וסיכון לטעויות. ההתאמה האישית הייתה מינימלית: פריסות, קיצורי דרך ותבניות דיווח היו קבועים למעשה.'
          }
        },
        {
          type: 'text',
          label: { en: 'The Solution', he: 'הפתרון' },
          heading: { en: 'A customisable workspace at the core', he: 'מרחב עבודה מותאם אישית בליבה' },
          body: {
            en: 'I redesigned the platform around a streamlined radiology workflow with a customisable workspace at its centre. Radiologists could now arrange image panels, tools and report editors to match their personal working style. I introduced gesture-based controls for zooming, panning and annotation, high-contrast display modes for improved image clarity, template-based reporting for faster documentation, and real-time collaboration tools that allowed direct consultation with colleagues inside the system.',
            he: 'עיצבתי מחדש את הפלטפורמה סביב זרימת עבודה רדיולוגית יעילה עם מרחב עבודה מותאם אישית במרכזה. הרדיולוגים יכלו כעת לסדר פאנלי תמונה, כלים ועורכי דוחות בהתאם לסגנון העבודה האישי שלהם. הצגתי בקרות מבוססות-מחווה להגדלה, הזזה והערות, מצבי תצוגה בניגודיות גבוהה לבהירות תמונה משופרת, דיווח מבוסס-תבניות לתיעוד מהיר יותר, וכלי שיתוף פעולה בזמן אמת שאיפשרו התייעצות ישירה עם עמיתים בתוך המערכת.'
          },
          slot: 'cs-pacs-solution'
        },
        {
          type: 'list',
          label: { en: 'Goals', he: 'יעדים' },
          heading: { en: 'What the redesign had to achieve', he: 'מה העיצוב מחדש היה צריך להשיג' },
          items: [
            { en: 'Reduce the number of steps required to complete a standard diagnostic report', he: 'לצמצם את מספר הצעדים הנדרשים להשלמת דוח אבחנתי סטנדרטי' },
            { en: 'Introduce customisable workspaces so radiologists could configure their own environment', he: 'להציג מרחבי עבודה מותאמים אישית כדי שרדיולוגים יוכלו להגדיר את הסביבה שלהם' },
            { en: 'Integrate AI-driven automation for anomaly detection to reduce manual review time', he: 'לשלב אוטומציה מבוססת-AI לזיהוי חריגות כדי לצמצם זמן סקירה ידני' },
            { en: 'Enable real-time collaboration without leaving the active study', he: 'לאפשר שיתוף פעולה בזמן אמת בלי לצאת מהבדיקה הפעילה' },
            { en: 'Improve image clarity through high-contrast display modes and gesture controls', he: 'לשפר את בהירות התמונה באמצעות מצבי תצוגה בניגודיות גבוהה ובקרות מחווה' }
          ]
        },
        {
          type: 'text',
          label: { en: 'User Journey', he: 'מסע המשתמש' },
          heading: { en: 'From worklist to signed report', he: 'מרשימת העבודה ועד דוח חתום' },
          body: {
            en: 'The journey from worklist to signed report revealed three stages that generated the most friction: loading a study from the archive, annotating findings during image review, and generating the final report. I focused the redesign on reducing friction at each of those points specifically.',
            he: 'המסע מרשימת העבודה ועד דוח חתום חשף שלושה שלבים שיצרו את החיכוך הגדול ביותר: טעינת בדיקה מהארכיון, סימון ממצאים בזמן סקירת התמונה, והפקת הדוח הסופי. מיקדתי את העיצוב מחדש בהפחתת החיכוך בכל אחת מהנקודות הללו ספציפית.'
          },
          slot: 'cs-pacs-journey'
        },

        {
          type: 'text',
          label: { en: 'Wireframes', he: 'אבי-טיפוס סכמטיים' },
          heading: { en: 'One, two and three-monitor realities', he: 'מציאות של מסך אחד, שניים ושלושה' },
          body: {
            en: 'Layout patterns spanned single, dual and triple-monitor setups - each with different information-density needs but sharing the same component system. The most contested decision was report-editor placement: testing confirmed that a persistent split-screen kept radiologists anchored in context while dictating findings.',
            he: 'דפוסי הפריסה כיסו תצורות של מסך אחד, שניים ושלושה - כל אחת עם צרכי צפיפות-מידע שונים אך שיתוף אותה מערכת רכיבים. ההחלטה השנויה ביותר במחלוקת הייתה מיקום עורך הדוחות: בדיקה אישרה שמסך-מפוצל קבוע שמר על הרדיולוגים מעוגנים בהקשר בזמן הכתבת ממצאים.'
          },
          slot: 'cs-pacs-wireframes'
        },
        {
          type: 'text',
          label: { en: 'UI Design', he: 'עיצוב ממשק' },
          heading: { en: 'Dark-mode, calibrated for diagnosis', he: 'מצב כהה, מכויל לאבחון' },
          body: {
            en: 'The final UI introduced a dark-mode primary interface calibrated for diagnostic accuracy in low-light clinical environments, with high-contrast viewing modes and configurable window/level presets for different imaging modalities. The report editor used a structured template system: radiologists selected a body region and modality, and a pre-populated template appeared with clinical terminology pre-formatted, while free text could be added at any point. An autotext library let frequently used phrases be inserted with a single keystroke — reducing documentation time without reducing report quality. The AI anomaly-detection layer surfaced flagged regions as non-obstructive overlay indicators: present and visible, but never blocking the underlying image.',
            he: 'הממשק הסופי הציג ממשק ראשי במצב כהה המכויל לדיוק אבחנתי בסביבות קליניות בתאורה נמוכה, עם מצבי צפייה בניגודיות גבוהה והגדרות חלון/רמה הניתנות להגדרה עבור שיטות הדמיה שונות. עורך הדוחות השתמש במערכת תבניות מובנית: הרדיולוגים בחרו אזור גוף ושיטת הדמיה, ותבנית מאוכלסת-מראש הופיעה עם מינוח קליני מעוצב, בעוד טקסט חופשי ניתן היה להוסיף בכל נקודה. ספריית autotext איפשרה להזין ביטויים נפוצים בהקשת מקש אחת — וצמצמה את זמן התיעוד בלי לפגוע באיכות הדוח. שכבת זיהוי החריגות מבוססת-AI הציגה אזורים מסומנים כמחווני שכבה לא-חוסמים: נוכחים וגלויים, אך לעולם לא חוסמים את התמונה שמתחת.'
          },
          screens: [
            { title: { en: 'Structured template reporting', he: 'דיווח מבוסס-תבניות' }, desc: { en: 'Select a body region and modality and a pre-formatted clinical template appears — free text can be added anywhere.', he: 'בוחרים אזור גוף ושיטת הדמיה ותבנית קלינית מעוצבת מופיעה — טקסט חופשי ניתן להוספה בכל מקום.' }, slot: 'cs-pacs-screen-1' },
            { title: { en: 'High-contrast viewing modes', he: 'מצבי צפייה בניגודיות גבוהה' }, desc: { en: 'Configurable window/level presets per modality keep diagnostic detail readable in low-light reading rooms.', he: 'הגדרות חלון/רמה לכל שיטת הדמיה שומרות על פרטי אבחון קריאים בחדרי קריאה בתאורה נמוכה.' }, slot: 'cs-pacs-screen-2' },
            { title: { en: 'Non-obstructive AI overlays', he: 'שכבות AI לא-חוסמות' }, desc: { en: 'Flagged anomalies surface as overlay indicators — present and visible, but never blocking the underlying image.', he: 'חריגות מסומנות מופיעות כמחווני שכבה — נוכחות וגלויות, אך לעולם לא חוסמות את התמונה שמתחת.' }, slot: 'cs-pacs-screen-3' }
          ]
        },
        {
                  heading: { en: 'Surfacing new patterns at the moment of first relevance', he: 'לחשוף דפוסים חדשים ברגע הרלוונטי הראשון' },
          body: {
            en: 'The most significant finding was around gesture controls: radiologists initially underused them, defaulting to familiar mouse-based interactions. A short in-product onboarding tooltip at first use increased gesture adoption significantly in subsequent sessions.\nThis became a standard pattern in the design system - surface new interaction patterns contextually, at the moment of first relevance.',
            he: 'הממצא המשמעותי ביותר היה סביב בקרות המחווה: הרדיולוגים השתמשו בהן בתחילה במידה מועטה, וחזרו לאינטראקציות עכבר מוכרות. הסבר קצר בתוך-המוצר בשימוש הראשון הגדיל משמעותית את אימוץ המחוות בסשנים הבאים.\nזה הפך לדפוס סטנדרטי במערכת העיצוב - לחשוף דפוסי אינטראקציה חדשים בהקשר, ברגע הרלוונטי הראשון.'
          }
        },
        {
          type: 'results',
          label: { en: 'Business Impact', he: 'השפעה עסקית' },
          statement: {
            en: 'Outcomes.',
            he: 'תוצאות.'
          },
          metrics: [
            { value: '30%', label: { en: 'reduction in diagnosis and reporting time from optimised workflows and template-based reporting', he: 'הפחתה בזמן האבחון והדיווח הודות לזרימות עבודה ממוטבות ודיווח מבוסס-תבניות' } },
            { value: 'Real-time', label: { en: 'colleague consultation built in — no external comms apps during an active study', he: 'התייעצות עם עמיתים מובנית — ללא אפליקציות תקשורת חיצוניות במהלך בדיקה פעילה' } },
            { value: 'Adopted', label: { en: 'design patterns became the standard for all subsequent Philips clinical interface projects', he: 'דפוסי העיצוב הפכו לסטנדרט לכל פרויקטי הממשק הקליניים המאוחרים של Philips' } }
          ],
          items: [
            { en: 'AI-assisted anomaly detection reduced the manual review burden and improved detection consistency', he: 'זיהוי חריגות בסיוע AI הפחית את עומס הסקירה הידני ושיפר את עקביות הזיהוי' },
            { en: 'Customisable workspaces increased radiologist satisfaction and reduced onboarding time for new users', he: 'מרחבי עבודה מותאמים אישית הגבירו את שביעות רצון הרדיולוגים וקיצרו את זמן ההכשרה למשתמשים חדשים' },
            { en: 'Real-time collaboration eliminated the need for external communication applications during consultations', he: 'שיתוף פעולה בזמן אמת ביטל את הצורך באפליקציות תקשורת חיצוניות בעת התייעצויות' }
          ]
        },
        {
          type: 'reflection',
          label: { en: 'Learnings & Next Steps', he: 'לקחים וצעדים הבאים' },
          heading: { en: 'In clinical environments, efficiency is a patient-safety issue', he: 'בסביבות קליניות, יעילות היא עניין של בטיחות המטופל' },
          blocks: [
            { title: { en: 'Efficiency reframed as a clinical outcome', he: 'יעילות כתוצאה קלינית' }, body: { en: 'The most valuable insight: in clinical environments, efficiency is not a preference — it is a patient-safety issue. Every second saved in diagnosis has downstream consequences. That reframed every design decision from a usability question into a clinical-outcomes question.', he: 'התובנה החשובה ביותר: בסביבות קליניות, יעילות אינה העדפה — היא עניין של בטיחות המטופל. כל שנייה שנחסכת באבחון בעלת השלכות במורד הזרם. זה מיסגר מחדש כל החלטת עיצוב משאלה של שמישות לשאלה של תוצאות קליניות.' } },

          ]
        }
      ]
    },
    sections: [
      {
        heading: { en: 'The reality', he: 'המציאות' },
        body: {
          en: 'Radiologists read 80–120 studies a day. They have shortcuts memorized for tools released a decade ago. Any UI change costs hours of retraining across thousands of hospitals — so every change had to defend itself with data.',
          he: 'רדיולוגים קוראים 80-120 בדיקות ביום. הם זוכרים בעל-פה קיצורי דרך לכלים שיצאו לפני עשור. כל שינוי ב-UI עולה שעות הדרכה מחדש באלפי בתי חולים — כך שכל שינוי היה צריך להצדיק את עצמו עם נתונים.'
        }
      },
      {
        heading: { en: 'My focus', he: 'המיקוד שלי' },
        body: {
          en: 'Hanging protocols — the layouts that auto-arrange relevant prior studies next to the current one. I rebuilt the editor used by radiologists to define their own protocols, turning a 14-step wizard into a 3-step direct-manipulation canvas.',
          he: 'פרוטוקולי תליה — הפריסות שמסדרות אוטומטית בדיקות קודמות רלוונטיות ליד הבדיקה הנוכחית. בניתי מחדש את העורך שמשמש את הרדיולוגים להגדרת פרוטוקולים, והפכתי אשף בן 14 שלבים ל-3 שלבים על קנבס ישיר.'
        }
      }
    ]
  },
  {
    id: 'stor2',
    tag: { en: 'CRM · Web App', he: 'CRM · יישום רשת' },
    title: { en: 'stor.ai: Store Mapping', he: 'stor.ai: מיפוי חנות' },
    subtitle: { en: 'Bridging digital orders with physical space.', he: 'גשר בין הזמנות דיגיטליות לחלל פיזי.' },
    meta: 'Stor.ai · 2021–2022 · Lead Product Designer',
    summary: {
      en: 'A spatial CRM that lets retail ops map every aisle, shelf, and SKU — and then asks the right questions at the right time. Bonus: the picker app reads from this map.',
      he: 'מערכת CRM מרחבית שמאפשרת לתפעול הקמעונאי למפות כל מעבר, מדף ו-SKU — ולאחר מכן לשאול את השאלות הנכונות בזמן הנכון. בונוס: אפליקציית הליקוט קוראת מהמפה הזו.'
    },
    role: { en: 'Lead Product Designer', he: 'מעצב מוצר מוביל' },
    duration: { en: '8 months · 2021–2022', he: '8 חודשים · 2021–2022' },
    platform: { en: 'Web · B2B SaaS', he: 'ווב · B2B SaaS' },
    caseStudy: {
      hero: {
        image: 'uploads/Gemini_Generated_Image_qh6cqpqh6cqpqh6c.png',
        year: '2021–2022',
        overview: {
          en: [
            'As Lead Product Designer at stor.ai, I designed the Store Mapping module from the ground up. The module lets retailers map their physical store layout, assign product families to aisles, and generate optimized picking routes for online order fulfillment.',
            'The core challenge was replacing a fragmented three-screen workflow with a single, unified interface that store managers and operations teams could use without training. The system needed to scale from small independent retailers to large chain stores managing between 20,000 and 120,000 products.'
          ],
          he: [
            'עיצבתי את מודול מיפוי החנות עבור stor.ai — כלי CRM מבוסס-ווב שמאפשר לקמעונאים למפות דיגיטלית את החנויות הפיזיות שלהם ולמטב מסלולי ליקוט למילוי הזמנות אונליין. הוא משתלב בפלטפורמת ניהול הרשתות הרחבה של stor.ai ומטפל בין 20,000 ל-120,000 מוצרים לכל רשת.',
            'המודול בעל ערך מיוחד לקמעונאים ללא תוכנת פלנוגרמה ייעודית, ומספק חלופה נגישה וחסכונית בלי לוותר על דיוק תפעולי. הובלתי את מחזור ה-UX/UI המלא — תרמתי לחזון המוצר, ערכתי מחקר בחנויות, וסיפקתי את ממשק המיפוי השלם.'
          ]
        },
        groups: [
          { label: { en: 'Project', he: 'פרויקט' }, items: [
            { en: 'Lead Product Designer', he: 'מעצב מוצר מוביל' },
            { en: 'Stor.ai', he: 'Stor.ai' },
            { en: '8 months · 2021–2022', he: '8 חודשים · 2021–2022' }
          ] },
          { label: { en: 'Tools', he: 'כלים' }, items: [
            { en: 'Figma', he: 'Figma' }, { en: 'Web · B2B SaaS', he: 'ווב · B2B SaaS' }
          ] },
          { label: { en: 'Deliverables', he: 'תוצרים' }, items: [
            { en: 'UX research', he: 'מחקר UX' },
            { en: 'Information architecture', he: 'ארכיטקטורת מידע' },
            { en: 'Wireframes', he: 'אבי-טיפוס סכמטיים' },
            { en: 'Hi-fi prototypes', he: 'אבי-טיפוס ברזולוציה גבוהה' },
            { en: 'Usability testing', he: 'בדיקות שמישות' },
            { en: 'Design system extension', he: 'הרחבת מערכת עיצוב' },
            { en: 'Developer handoff', he: 'מסירה למפתחים' }
          ] }
        ]
      },
      blocks: [
        {
          type: 'statement', variant: 'problem',
          label: { en: 'The Problem', he: 'הבעיה' },
          mediaSide: 'right',
          slot: 'cs-stor2-problem',
          slotSrc: 'uploads/previous_workflow_flow.png',
          slotStyle: 'display:block;width:400px;height:687px;',
          figureStyle: 'width:400px;',
          heading: { en: 'Three screens to do one job', he: 'שלושה מסכים לעבודה אחת' },
          text: {
            en: 'The existing CRM mapping module splits a single workflow across three screens: Transition Creation, Product Family Association, and Product Point Association. Store managers had to navigate among all three to complete a single mapping session.\nThe result was an error-prone process that teams avoided. Store data fell out of date. When data was inaccurate, route selection was inefficient, and order fulfillment suffered downstream.\n<ul class="cs2-bullets"><li><strong>Fragmented workflow:</strong> Completing one mapping task required switching between three screens. There was no single view of a store’s layout or assignment status.</li><li><strong>No visual logic:</strong> Product families had no clear visual connection to store transitions. Teams had to memorize relationships that the interface never showed them.</li><li><strong>No support for modern operations:</strong> The system had no support for zone picking or robotic warehouse workflows, which stor.ai’s retail clients were actively adopting.</li></ul>',
            he: 'לא הייתה אינדיקציה חזותית אילו משפחות מוצרים קשורות לאילו מעברים. התהליך היה מועד לשגיאות, גוזל זמן והרתיע מעדכונים סדירים. ליקוט באזורים ותפעול מחסנים רובוטי לא נתמכו כלל.'
          }
        },
        {
          type: 'text',
          label: { en: 'The Solution', he: 'הפתרון' },
          heading: { en: 'One split-screen replaced three disconnected views', he: 'מסך מפוצל אחד החליף שלושה תצוגות מנותקות' },
          body: {
            en: 'I redesigned the mapping experience into a single split-screen interface. Aisles sit on the left. The full product hierarchy sits on the right. Store managers assign product families directly by selecting an aisle and checking off categories. No screen switching. No context loss.\nThe interface introduced color-coded assignment indicators so teams could see at a glance what was mapped and what was missing. Drag-and-drop aisle ordering matched the way store managers think about their physical space.\nThe design also introduced support for multiple picking route strategies: Zigzag, U-turn, and Custom. Zone creation and management were built in from the start.',
            he: 'איחדתי את שלושת המסכים המפוצלים לממשק מסך-מפוצל מאוחד אחד — ניהול מעברים משמאל, היררכיית מוצרים הניתנת לחיפוש מימין. הוספתי מחוונים מקודדי-צבע לסטטוס שיוך משפחות מוצרים, בניתי תמיכה בליקוט באזורים ובאסטרטגיות מסלול מרובות, ועיצבתי את המערכת סביב משפחות מוצרים ולא מוצרים בודדים כדי לשמור על ממשק נהיל בקנה מידה.'
          },
          mediaSide: 'right',
          slot: 'cs-stor2-solution',
          slotSrc: 'uploads/Store%20mapping%20-%20assign.png',
          slotStyle: 'display:block;width:500px;height:282px;',
          figureStyle: 'width:500px;align-self:end;'
        },
        {
          type: 'list',
          label: { en: 'Goals', he: 'יעדים' },
          heading: { en: 'What the redesign had to achieve', he: 'מה העיצוב מחדש היה צריך להשיג' },
          items: [
            { en: 'Replace the three-screen workflow with a single unified mapping interface', he: 'להחליף את זרימת העבוה בת שלושה מסכים בממשק מיפוי מאוחד אחד' },
            { en: 'Give store managers a real-time visual view of assignment status across all product families', he: 'לתת למנהלי חנות תצוגה חזותית בזמן אמת של סטאטוס השיוך בכל משפחות המוצרים' },
            { en: 'Support zone picking and multi-route strategies for modern retail operations', he: 'לתמוך בליקוט באזורים ואסטרטגיות רבות-מסלול לפעילות קמעונאית מודרנית' },
            { en: 'Scale to stores with up to 120,000 products without performance degradation', he: 'להתרחב לחנויות עם עד 120,000 מוצרים ללא ירידה בביצועים' },
            { en: 'Reduce onboarding time by keeping the interface consistent with the existing stor.ai design system', he: 'לצמצם זמן היעלה על ידי שמירת הממשק עקבי עם מערכת העיצוב הקיימת של stor.ai' },
            
          ]
        },
        {
          type: 'text',
          label: { en: 'User Journey', he: 'מסע המשתמש' },
          heading: { en: 'From scattered tasks to one continuous flow', he: 'ממשימות מפוצרות לזרימה אחת רצופה' },
          body: {
            en: 'I mapped the end-to-end journey of a store operations manager across a full mapping session: logging in, selecting a store location, creating aisles, assigning product families, and saving the layout for route optimization.\nThe journey revealed two critical friction points in the old system. Managers had to hold the store layout in memory while switching screens because the interface never showed the full picture at once. And when a product family was unassigned, there was no visual signal pointing to the gap.\nThe redesigned journey addressed both problems. Aisles and product hierarchy are visible simultaneously. Unassigned families are flagged with a counter (2306/0 in the empty state). The manager never leaves the active screen to complete a full mapping session.',
            he: 'מיפיתי את המסע מקצה לקצה של מנהל חנות שמקים ומתחזק את מפת החנות שלו — מהתחברות ראשונה, דרך יצירת מעברים, שיוך משפחות מוצרים, טיפול במוצרים לא משויכים ושמירת פריסה שלמה. המסע חשף שמנהלים ניגשו למשימה מרחבית, לא היררכית: מעברים פיזיים קודם, מוצרים אחר כך. המערכת הקודמת אילצה את ההפך — שיוך משפחות מוצרים לפני יצירת מעברים, מה שיצר חיכוך קוגניטיבי מיידי. המסע המעוצב מחדש הציב את יצירת המעברים בתחילת הזרימה, בהתאמה לאופן שבו מנהלים באמת חושבים. תובנה יחידה זו, שאוששה בבדיקות, הפכה לעיקרון המבני מאחורי כל החלטת פריסה שבאה אחריה.'
          },
          mediaSide: 'right',
          slot: 'cs-stor2-journey',
          slotSrc: 'uploads/zone_picking_diagram.png',
          slotStyle: 'display:block;width:500px;max-width:100%;height:267px;',
          figureStyle: 'width:500px;max-width:100%;align-self:start;'
        },
        {
          type: 'text',
          label: { en: 'Competitors', he: 'ניתוח תחרותי' },
          heading: { en: 'Planogram tools: rich visuals, wrong audience', he: 'כלי פלנוגרמה: חזותיים עשירים, קהל לא נכון' },
          body: {
            en: 'I studied the major planogram tools on the market, including OpenCatman and established enterprise providers. The pattern was consistent. These tools offered detailed visual store modeling at a high implementation cost and with a steep learning curve.\n\nstor.ai\u2019s retail clients, particularly those without existing Planogram software, needed something different. They needed a system that was fast to set up, easy to update, and deeply integrated with order management workflows.\n\nThat informed the decision to build around component libraries and product family logic rather than visual shelf rendering. The result was faster to build, faster to learn, and directly connected to the picking workflow.',
            he: 'חקרתי את כלי הפלנוגרמה המובילים בשוק.'
          },
          gallery: [
            { id: 'cs-stor2-comp-1', src: 'uploads/plan_01.png' },
            { id: 'cs-stor2-comp-2', src: 'uploads/plan_02.png' },
            { id: 'cs-stor2-comp-3', src: 'uploads/plan_03.png' },
            { id: 'cs-stor2-comp-4', src: 'uploads/plan_04.png' }
          ],
          galleryStyle: 'height:660px;margin-top:40px;'
        },
        {
          type: 'text',
          label: { en: 'Wireframes', he: 'אבי-טיפוס סכמטיים' },
          heading: { en: 'Testing the layout before committing to split-screen', he: 'בדיקת הפריסה לפני התחייבות למסך מפוצל' },
          body: {
            en: 'I started with low-fidelity wireframes to test whether a split-screen approach would work at scale. Early explorations tested different arrangements of aisles, product trees, and mapping controls.\n\nA key decision was whether to lead with aisles or product families on the left panel. User testing revealed that store managers think in terms of physical space first. They want to create an aisle, then fill it. That finding drove the final layout: aisles on the left, product hierarchy on the right.\n\nI tested three panel configurations before settling on the final structure.',
            he: 'בחנתי תצורות מרובות להצגת מעברים, עצי מוצרים ובקרות מיפוי על מסך אחד. אבי-טיפוס מוקדמים בחנו מודל לשוניות, קנבס מסך-מלא וגישת פאנל-צד לפני שהגעתי למסך-מפוצל — ששמר על המרחבי (מעברים) ועל הקטגורי (מוצרים) בתצוגה קבועה ללא החלפת הקשר. החלטה קריטית הייתה כיצד לייצג משפחות מוצרים לא משויכות. בחינת תגים, מילויי צבע ופסי התקדמות קבעה שמונה מספרי פשוט לכל מעבר, בשילוב מתג להצגת משפחות לא משויכות בלבד, היה היעיל ביותר למנהלים בסבב הקמה מהיר.'
          },
          mediaSide: 'right',
          slot: 'cs-stor2-wireframes',
          gallery: [
            { id: 'cs-stor2-wf-1', src: 'uploads/wireframes_01.png' },
            { id: 'cs-stor2-wf-2', src: 'uploads/wireframes_02.png' },
            { id: 'cs-stor2-wf-3', src: 'uploads/wireframes_03.png' },
            { id: 'cs-stor2-wf-4', src: 'uploads/wireframes_04.png' },
            { id: 'cs-stor2-wf-5', src: 'uploads/wireframes_05.png' },
            { id: 'cs-stor2-wf-6', src: 'uploads/wireframes_06.png' },
            { id: 'cs-stor2-wf-7', src: 'uploads/wireframes_07.png' }
          ],
          figureStyle: 'align-self:end;',
          galleryStyle: 'height:300px;'
        },
        {
          type: 'text',
          label: { en: 'UI Design', he: 'עיצוב ממשק' },
          heading: { en: 'Built on the stor.ai design system', he: 'בנוי על מערכת העיצוב של stor.ai' },
          body: {
            en: 'The final UI used the existing stor.ai design system as its foundation. This was a deliberate decision. Store managers who used both the CRM module and the Fulfillment App needed to switch between the two without relearning the interface.\nThe split-screen layout surfaces two things simultaneously: the physical store structure on the left and the complete product hierarchy on the right. Status indicators show assignment progress at the category level. The toggle for unassigned families instantly filters the hierarchy, so managers can work through gaps without scrolling the full list.\nThe design system built for this module was later used as the visual foundation for the Retail Fulfillment App, reducing design and development time for subsequent features on the platform.',
            he: 'העיצוב הסופי כלל ממשק מסך-מפוצל מאוחד — ניהול מעברים משמאל, פאנל היררכיית מוצרים הניתן לחיפוש מימין. המעברים סודרו בגרירה ושחרור עם מחוונים מקודדי-צבע שהציגו סטטוס השלמה במבט. פאנל ההיררכיה תמך בחיפוש לפי קטגוריה, משפחה או ברקוד, ומתג להצגת משפחות לא משויכות בלבד — שצמצם את המורכבות הנראית בהקמה מ-120,000 מוצרים לתת-הקבוצה הניתנת לפעולה. הממשק נבנה ישירות על מערכת העיצוב של stor.ai שנוצרה בפרויקט אפליקציית מילוי ההזמנות; שימוש חוזר באותם רכיבים ושפה חזותית אמר שמשתמשים מנוסים לא נזקקו להתמצאות מחדש וקיצר משמעותית את זמן העיצוב והפיתוח.'
          },
          embed: {
            src: 'https://embed.figma.com/proto/LLL2MtlIH4BTmXAhA7BHMQ/mapping?node-id=341-164061&viewport=1756%2C3474%2C0.09&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=341%3A164061&page-id=0%3A1&embed-host=share'
          }
        },
        {
          type: 'results',
          label: { en: 'Business Impact', he: 'השפעה עסקית' },
          statement: {
            en: 'One interface replaced three. Store data became usable.',
            he: 'ממשק אחד החליף שלושה. נתוני החנות הפכו לשמישים.'
          },
          body: {
            en: 'The unified mapping interface eliminated the three-screen workflow. Store managers completed a full mapping session without leaving a single screen.\nThe design system established here became the foundation for the Retail Fulfillment App module, cutting design and development time for subsequent features across the stor.ai platform.',
            he: 'ממשק המיפוי המאוחד ביטל את זרימת העבודה בת שלושה המסכים. מנהלי חנות השלימו סשן מיפוי מלא מבלי לעזוב מסך אחד.'
          },
          metrics: [
            { value: '60%', label: { en: 'estimated reduction in setup time for a full store map', he: 'הפחתה מוערכת בזמן ההקמה של מפת חנות מלאה' } },
            { value: '3 → 1', label: { en: 'fragmented screens consolidated into one unified interface', he: 'מסכים מפוצלים אוחדו לממשק מאוחד אחד' } },
            { value: '120K', label: { en: 'products per chain handled without performance degradation', he: 'מוצרים לרשת מטופלים ללא ירידה בביצועים' } }
          ],
          items: [
            { en: 'Three separate mapping screens consolidated into one unified interface', he: 'שלושה מסכי מיפוי נפרדים אוחדו לממשק מאוחד אחד' },
            { en: 'Product hierarchy visible alongside store layout for the first time', he: 'היררכיית מוצרים גלויה לצד פריסת החנות לראשונה' },
            { en: 'Zone picking and multi-route strategies are enabled for modern retail operations', he: 'ליקוט באזורים ואסטרטגיות רבות-מסלול זמינים לפעילות קמעונאית מודרנית' },
            { en: 'Design system reused across the Fulfillment App, reducing future build time', he: 'מערכת עיצוב שומשת חוזר באפליקציית המילוי, ומצמצת זמן בנייה עתידי' }
          ]
        },
        {
          type: 'reflection',
          label: { en: 'Learnings & Next Steps', he: 'לקחים וצעדים הבאים' },
          heading: { en: 'Map the store yourself before you design for it', he: 'מפה את החנות בעצמך לפני שאתה מעצב עבורה' },
          blocks: [
            { title: { en: 'The biggest lesson', he: 'השיעור הגדול ביותר' }, body: { en: 'I spent a week physically mapping stores and warehouses before touching Figma. That week changed everything. The decisions I made about aisle ordering, assignment flow and visual hierarchy came directly from standing in a store and doing the work myself. Research from the field makes design decisions defensible in ways that desk research never does.', he: 'בiliתי שבוע במיפוי פיזי של חנויות ומחסנים לפני שנגעתי ב-Figma. השבוע הזה שינה הכל. ההחלטות שקיבלתי לגבי סדר המעברים, זרימת ההקצאה והיררכיה חזותית הגיעו ישירות מעמידה בחנות ועשיית העבודה בעצמי. מחקר שטח הופך החלטות עיצוב לניתנות להגנה בדרכים שמחקר שולחני אף פעם לא עושה.' } },
            { title: { en: 'What I would pursue next', he: 'מה הייתי ממשיך לפתח' }, body: { en: 'Offline mode for mapping sessions in stores with poor connectivity. AI-assisted zone suggestions based on order frequency data. A completion dashboard so operations managers track mapping progress across multiple store locations. Multilingual support to address accessibility gaps identified during testing.', he: 'מצב לא מקוון לסשנים של מיפוי בחנויות עם קישוריות גרועה. הצעות אזורים בסיוע AI על בסיס נתוני תדירות הזמנות. לוח שלמות כדי שמנהלי תפעול יוכלו לעקוב אחר התקדמות המיפוי במספר מיקומי חנויות. תמיכה רב-לשונית לטיפול בפערי נגישות שזוהו בבדיקות.' } }
          ]
        }
      ]
    },
    sections: [
      {
        heading: { en: 'Why it mattered', he: 'למה זה משנה' },
        body: {
          en: 'A single supermarket has 30,000+ SKUs and rearranges twice a year. Without a live store map, every other tool downstream — inventory, picking, planograms — operates on stale assumptions. We turned the map into the source of truth.',
          he: 'בסופרמרקט יחיד יש 30,000+ SKU והוא מסדר מחדש פעמיים בשנה. בלי מפת חנות חיה, כל כלי אחר במורד הזרם — מלאי, ליקוט, פלנוגרמות — פועל על הנחות מיושנות. הפכנו את המפה למקור האמת.'
        }
      },
      {
        heading: { en: 'Craft', he: 'מלאכה' },
        body: {
          en: 'A drag-and-drop floor planner with snap-to-grid, copy-paste fixtures, and a "spray paint" SKU placement mode. The hardest interaction: bulk-rotating an entire aisle of fixtures without losing the directional "front" of each shelf.',
          he: 'מתכנן רצפה גרור-ושחרר עם הצמדה לרשת, העתק-הדבק של רהיטים, ומצב הצבה "ספריי" של SKU. האינטראקציה המאתגרת ביותר: סיבוב קבוצתי של מעבר שלם של רהיטים בלי לאבד את הצד הקדמי של כל מדף.'
        }
      }
    ]
  },
  {
    id: 'dragon',
    tag: { en: 'QSR · AI · Logistics', he: 'מסעדות · AI · לוגיסטיקה' },
    title: { en: 'Restaurant Management System', he: 'מערכת ניהול מסעדות' },
    meta: 'Dragontail Systems · 2018 · Lead Product Designer',
    summary: {
      en: 'An AI-driven kitchen orchestration suite for QSR chains — sequences orders to leave the oven in the right order for the right delivery batches.',
      he: 'חבילת תזמור מטבחים מבוססת AI לרשתות מסעדות מהירות — מסדרת הזמנות כך שייצאו מהתנור בסדר הנכון למשלוחים הנכונים.'
    },
    role: { en: 'Lead Product Designer', he: 'מעצב מוצר מוביל' },
    duration: { en: '11 months', he: '11 חודשים' },
    platform: { en: 'In-kitchen tablets · Driver mobile', he: 'טאבלטים במטבח · מובייל לנהגים' },
    caseStudy: {
      hero: {
        image: 'uploads/Gemini_Generated_Image_v1ep6kv1ep6kv1ep.png',
        year: '2018',
        overview: {
          en: [
            'As Lead Product Designer at Dragontail Systems — part of Yum! Brands, operating KFC, Pizza Hut and Taco Bell — I designed three interconnected products that together managed the full operational flow of a quick-service restaurant: the Kitchen Screen, the Manager Station and the Delivery Driver App.',
            'The challenge was to bring real-time visibility, AI-driven routing and operational accountability to a high-velocity, error-prone environment where a missed order or delayed delivery directly impacted customer experience and brand reputation.'
          ],
          he: [
            'כמעצב מוצר מוביל ב-Dragontail Systems — חלק מ-Yum! Brands, שמפעילה את KFC, Pizza Hut ו-Taco Bell — עיצבתי שלושה מוצרים מקושרים שניהלו יחד את כל הזרימה התפעולית של מסעדת שירות מהיר: מסך המטבח, עמדת המנהל ואפליקציית נהג המשלוחים.',
            'האתגר היה להביא נראות בזמן אמת, ניתוב מבוסס-AI ואחריותיות תפעולית לסביבה מהירה ומועדת-לטעויות שבה הזמנה שהוחמצה או משלוח שהתעכב השפיעו ישירות על חוויית הלקוח ועל המוניטין של המותג.'
          ]
        },
        groups: [
          { label: { en: 'Project', he: 'פרויקט' }, items: [
            { en: 'Lead Product Designer', he: 'מעצב מוצר מוביל' },
            { en: 'Dragontail Systems (Yum! Brands)', he: 'Dragontail Systems (Yum! Brands)' },
            { en: '2018', he: '2018' }
          ] },
          { label: { en: 'Products', he: 'מוצרים' }, items: [
            { en: 'Kitchen Screen — wall display', he: 'מסך מטבח — תצוגת קיר' },
            { en: 'Manager Station — web dashboard', he: 'עמדת מנהל — לוח ווב' },
            { en: 'Driver App — iOS / Android', he: 'אפליקציית נהג — iOS / אנדרואיד' }
          ] },
          { label: { en: 'Tools', he: 'כלים' }, items: [
            { en: 'Adobe XD', he: 'Adobe XD' }, { en: 'Figma', he: 'Figma' }
          ] },
          { label: { en: 'Deliverables', he: 'תוצרים' }, items: [
            { en: 'Discovery research', he: 'מחקר גילוי' },
            { en: 'User flows', he: 'זרימות משתמש' },
            { en: 'Wireframes', he: 'אבי-טיפוס סכמטיים' },
            { en: 'Hi-fi prototypes', he: 'אבי-טיפוס ברזולוציה גבוהה' },
            { en: 'UI design system', he: 'מערכת עיצוב' },
            { en: 'Developer handoff', he: 'מסירה למפתחים' }
          ] }
        ]
      },
      blocks: [
        {
          type: 'statement', variant: 'problem',
          label: { en: 'The Problem', he: 'הבעיה' },
          text: {
            en: 'Kitchen staff, managers and delivery drivers were operating with no shared real-time visibility into order status. Kitchen teams had no way to prioritise preparation based on driver proximity. Managers had no single view of kitchen throughput, delivery status and carrier performance. Drivers received assignments manually, with no optimised routing. The result was delayed orders, food-quality issues from poor timing, and no data trail for performance accountability.',
            he: 'צוות המטבח, המנהלים ונהגי המשלוחים פעלו ללא נראות משותפת בזמן אמת לסטטוס ההזמנות. לצוותי המטבח לא הייתה דרך לתעדף הכנה לפי קרבת הנהג. למנהלים לא הייתה תצוגה אחת של תפוקת המטבח, סטטוס המשלוחים וביצועי השליחים. הנהגים קיבלו הקצאות ידנית, ללא ניתוב ממוטב. התוצאה הייתה הזמנות מאוחרות, בעיות איכות מזון מתזמון לקוי, וללא תיעוד נתונים לאחריותיות ביצועים.'
          }
        },
        {
          type: 'text',
          label: { en: 'The Solution', he: 'הפתרון' },
          heading: { en: 'Three interfaces, one real-time data layer', he: 'שלושה ממשקים, שכבת נתונים אחת בזמן אמת' },
          body: {
            en: 'I designed a connected system of three interfaces sharing a real-time data layer. The Kitchen Screen displayed live order cards with colour-coded priority and preparation timers. The Manager Station provided a centralised dashboard with order status, a delivery map, carrier performance and kitchen metrics. The Driver App used AI-driven routing to assign orders optimally, with live navigation and status updates throughout the delivery flow.',
            he: 'עיצבתי מערכת מחוברת של שלושה ממשקים שחולקים שכבת נתונים בזמן אמת. מסך המטבח הציג כרטיסי הזמנה חיים עם עדיפות מקודדת-צבע וטיימרי הכנה. עמדת המנהל סיפקה לוח מרכזי עם סטטוס הזמנות, מפת משלוחים, ביצועי שליחים ומדדי מטבח. אפליקציית הנהג השתמשה בניתוב מבוסס-AI להקצאת הזמנות באופן ממוטב, עם ניווט חי ועדכוני סטטוס לאורך כל זרימת המשלוח.'
          },
          slot: 'cs-dragon-solution'
        },
        {
          type: 'list',
          label: { en: 'Goals', he: 'יעדים' },
          heading: { en: 'What the system had to achieve', he: 'מה המערכת הייתה צריכה להשיג' },
          items: [
            { en: 'Give kitchen staff real-time visibility into order priority and preparation timing', he: 'לתת לצוות המטבח נראות בזמן אמת לעדיפות הזמנות ולתזמון ההכנה' },
            { en: 'Provide managers with a single-screen view across kitchen, carriers and delivery', he: 'לספק למנהלים תצוגת מסך-אחד על המטבח, השליחים והמשלוחים' },
            { en: 'Optimise driver assignments and routes through AI-driven logistics', he: 'למטב הקצאות ומסלולי נהגים באמצעות לוגיסטיקה מבוססת-AI' },
            { en: 'Reduce average delivery time through better coordination of preparation and dispatch', he: 'לצמצם את זמן המשלוח הממוצע באמצעות תיאום טוב יותר בין הכנה לשיגור' },
            { en: 'Design for high-stress, fast-movement environments where errors have immediate consequences', he: 'לעצב לסביבות בלחץ גבוה ותנועה מהירה שבהן לטעויות יש השלכות מיידיות' },
            { en: 'Create a consistent design system across all three products despite different screens and contexts', he: 'ליצור מערכת עיצוב עקבית על פני שלושת המוצרים למרות מסכים והקשרים שונים' }
          ]
        },
        {
          type: 'text',
          label: { en: 'User Journey', he: 'מסע המשתמש' },
          heading: { en: 'The handoff between products is the product', he: 'המעבר בין המוצרים הוא המוצר' },
          body: {
            en: 'I mapped three separate journeys — chef, manager and driver — and then traced where they intersected. The critical intersection was the moment a kitchen order was completed and a driver needed to be dispatched. In the existing process, this handoff was verbal, inconsistent and a primary source of delay. Redesigning the handoff as an automated system event — the Kitchen Screen marking an order complete triggers a driver assignment in the Manager Station and a notification in the Driver App — eliminated the verbal dependency and reduced average handoff time.',
            he: 'מיפיתי שלושה מסעות נפרדים — טבח, מנהל ונהג — ואז התחקיתי אחר נקודות החיתוך ביניהם. נקודת החיתוך הקריטית הייתה הרגע שבו הזמנה במטבח הושלמה ונהג נדרש לשיגור. בתהליך הקיים, המעבר הזה היה מילולי, לא עקבי ומקור מרכזי לעיכוב. עיצוב מחדש של המעבר כאירוע מערכת אוטומטי — סימון הזמנה כהושלמה במסך המטבח מפעיל הקצאת נהג בעמדת המנהל והתראה באפליקציית הנהג — ביטל את התלות המילולית וצמצם את זמן המעבר הממוצע.'
          },
          slot: 'cs-dragon-journey'
        },
        {
          type: 'text',
          label: { en: 'Wireframes', he: 'אבי-טיפוס סכמטיים' },
          heading: { en: 'Sorting by urgency, not status', he: 'מיון לפי דחיפות, לא לפי סטטוס' },
          body: {
            en: 'The Kitchen Screen required the most iteration. Early wireframes tested column-based layouts grouping orders by status versus row-based layouts grouping by preparation urgency. Operational testing with actual kitchen staff in simulated service conditions confirmed that urgency-based grouping — with visual timers — led to faster and more accurate preparation prioritisation. The Manager Station wireframes explored information density across three complexity levels: a minimal daily overview, a standard operational view and a full analytics view. The final design defaulted to the operational view with one-click expansion for analytics.',
            he: 'מסך המטבח דרש את מירב האיטרציות. אבי-טיפוס מוקדמים בחנו פריסות מבוססות-עמודות שמקבצות הזמנות לפי סטטוס מול פריסות מבוססות-שורות שמקבצות לפי דחיפות הכנה. בדיקות תפעוליות עם צוות מטבח אמיתי בתנאי שירות מדומים אישרו שקיבוץ מבוסס-דחיפות — עם טיימרים חזותיים — הוביל לתעדוף הכנה מהיר ומדויק יותר. אבי-טיפוס עמדת המנהל בחנו צפיפות מידע בשלוש רמות מורכבות: סקירה יומית מינימלית, תצוגה תפעולית סטנדרטית ותצוגת אנליטיקה מלאה. העיצוב הסופי נפתח כברירת מחדל בתצוגה התפעולית עם הרחבה בלחיצה לאנליטיקה.'
          },
          slot: 'cs-dragon-wireframes'
        },
        {
          type: 'text',
          label: { en: 'UI Design', he: 'עיצוב ממשק' },
          heading: { en: 'Readable from across the kitchen floor', he: 'קריא מקצה רצפת המטבח' },
          body: {
            en: 'The Kitchen Screen used a dark interface optimised for visibility in bright kitchen environments. Order cards used a three-state colour system — white for incoming, amber for in-progress, red for overdue — visible from across the kitchen floor. The Manager Station used a split-panel layout: order list with status filters on the left, live delivery map on the right, carrier performance metrics across the top — every state surfaced in the main view, no drilling required for standard operational decisions. The Driver App followed a sequential single-screen flow: each screen presented exactly one decision or action — accept assignment, confirm pickup, navigate, confirm delivery. No menus, no tabs, no unnecessary choices during active delivery.',
            he: 'מסך המטבח השתמש בממשק כהה ממוטב לנראות בסביבות מטבח מוארות. כרטיסי ההזמנה השתמשו במערכת צבעים תלת-מצבית — לבן לנכנס, ענבר בתהליך, אדום לבאיחור — נראית מקצה רצפת המטבח. עמדת המנהל השתמשה בפריסת פאנל-מפוצל: רשימת הזמנות עם מסנני סטטוס משמאל, מפת משלוחים חיה מימין, מדדי ביצועי שליחים לאורך הראש — כל מצב מוצג בתצוגה הראשית, ללא צורך בצלילה להחלטות תפעוליות סטנדרטיות. אפליקציית הנהג עקבה אחר זרימת מסך-יחיד עוקבת: כל מסך הציג בדיוק החלטה או פעולה אחת — קבלת הקצאה, אישור איסוף, ניווט, אישור מסירה. ללא תפריטים, ללא לשוניות, ללא בחירות מיותרות במהלך משלוח פעיל.'
          },
          screens: [
            { title: { en: 'Three-state order cards', he: 'כרטיסי הזמנה תלת-מצביים' }, desc: { en: 'White incoming, amber in-progress, red overdue — readable at a glance from across a busy kitchen.', he: 'לבן נכנס, ענבר בתהליך, אדום באיחור — קריא במבט מקצה מטבח עמוס.' }, slot: 'cs-dragon-screen-1' },
            { title: { en: 'Manager split-panel', he: 'פאנל-מפוצל למנהל' }, desc: { en: 'Order list and status filters on the left, live delivery map on the right, carrier metrics on top — no drilling.', he: 'רשימת הזמנות ומסנני סטטוס משמאל, מפת משלוחים חיה מימין, מדדי שליחים למעלה — ללא צלילה.' }, slot: 'cs-dragon-screen-2' },
            { title: { en: 'One decision per driver screen', he: 'החלטה אחת לכל מסך נהג' }, desc: { en: 'Accept, confirm pickup, navigate, confirm delivery — a sequential flow with no menus during active delivery.', he: 'קבלה, אישור איסוף, ניווט, אישור מסירה — זרימה עוקבת ללא תפריטים במהלך משלוח פעיל.' }, slot: 'cs-dragon-screen-3' }
          ]
        },
        {
          type: 'text',
          label: { en: 'Usability Testing', he: 'בדיקות שמישות' },
          heading: { en: 'Under pressure, position beats colour', he: 'תחת לחץ, המיקום מנצח את הצבע' },
          body: {
            en: 'I conducted testing in active restaurant environments during service hours, observing kitchen staff, managers and drivers using the prototype system alongside their existing tools. The most important finding from kitchen testing: staff ignored colour coding when under time pressure and relied exclusively on position — items at the top of the screen were treated as highest priority regardless of colour. This led to the decision to sort by urgency automatically, rather than display urgency as an attribute.',
            he: 'ערכתי בדיקות בסביבות מסעדה פעילות בשעות השירות, וצפיתי בצוות המטבח, במנהלים ובנהגים משתמשים במערכת האבטיפוס לצד הכלים הקיימים שלהם. הממצא החשוב ביותר מבדיקות המטבח: הצוות התעלם מהקידוד הצבעוני תחת לחץ זמן והסתמך בלעדית על מיקום — פריטים בראש המסך נתפסו כעדיפות העליונה ללא קשר לצבע. זה הוביל להחלטה למיין לפי דחיפות אוטומטית, במקום להציג דחיפות כתכונה.'
          }
        },
        {
          type: 'results',
          label: { en: 'Business Impact', he: 'השפעה עסקית' },
          statement: {
            en: 'A connected system that cut the verbal handoff out of the loop — deployed across Yum! Brands chains internationally.',
            he: 'מערכת מחוברת שהוציאה את המעבר המילולי מהמשוואה — בפריסה ברשתות Yum! Brands ברחבי העולם.'
          },
          metrics: [
            { value: '11%', label: { en: 'reduction in average order-to-door time after rollout', he: 'הפחתה בזמן ההזמנה-עד-הדלת הממוצע לאחר ההשקה' } },
            { value: '3 → 1', label: { en: 'products unified around a single real-time data layer', he: 'מוצרים אוחדו סביב שכבת נתונים אחת בזמן אמת' } },
            { value: '8', label: { en: 'countries where the system deployed across Yum! Brands chains', he: 'מדינות שבהן המערכת נפרסה ברשתות Yum! Brands' } }
          ],
          items: [
            { en: 'Kitchen preparation errors decreased thanks to priority-sorted order display with visual timers', he: 'שגיאות הכנה במטבח פחתו הודות לתצוגת הזמנות ממוינת-עדיפות עם טיימרים חזותיים' },
            { en: 'Manager visibility into real-time operations reduced the need for verbal status checks during service', he: 'נראות המנהל לפעילות בזמן אמת הפחיתה את הצורך בבדיקות סטטוס מילוליות במהלך השירות' },
            { en: 'Driver app adoption was high thanks to the simplified sequential model requiring minimal training', he: 'אימוץ אפליקציית הנהג היה גבוה הודות למודל העוקב הפשוט שדרש הכשרה מינימלית' }
          ]
        },
        {
          type: 'reflection',
          label: { en: 'Learnings & Next Steps', he: 'לקחים וצעדים הבאים' },
          heading: { en: 'Design for the worst moment, not the average one', he: 'לעצב לרגע הגרוע ביותר, לא לממוצע' },
          blocks: [
            { title: { en: 'Stress-test against the rush', he: 'מבחן עמידות מול שעת העומס' }, body: { en: 'A QSR kitchen during a Friday dinner rush is loud, hot, fast and unforgiving. Every decision that worked in a calm usability session had to be stress-tested against that reality. Design for the worst moment, not the average one.', he: 'מטבח מסעדה מהירה בשעת עומס של ערב שישי הוא רועש, חם, מהיר ובלתי סלחני. כל החלטה שעבדה במפגש שמישות רגוע הייתה צריכה לעבור מבחן עמידות מול המציאות הזו. לעצב לרגע הגרוע ביותר, לא לממוצע.' } },
            { title: { en: 'The handoff is the product', he: 'המעבר הוא המוצר' }, body: { en: 'In connected multi-product systems, the handoff between products is the product. The moment a kitchen order completes and becomes a driver assignment was where the whole system either worked or failed. Designing that transition explicitly — as a system event, not an implementation detail — was the decision that made everything else function.', he: 'במערכות רב-מוצריות מחוברות, המעבר בין המוצרים הוא המוצר. הרגע שבו הזמנת מטבח מסתיימת והופכת להקצאת נהג היה המקום שבו כל המערכת או הצליחה או נכשלה. עיצוב המעבר הזה במפורש — כאירוע מערכת, לא כפרט מימוש — היה ההחלטה שגרמה לכל השאר לתפקד.' } }
          ]
        }
      ]
    },
    sections: [
      {
        heading: { en: 'Pressure environment', he: 'סביבת לחץ' },
        body: {
          en: 'A pizza oven runs hot, fast, and never stops. Kitchen staff glance at the screen for under a second. The UI had to communicate state at 6 feet away — color, position, motion. Anything that required reading was a failure.',
          he: 'תנור פיצה רץ חם, מהר ולא נעצר. עובדי המטבח מציצים במסך פחות משנייה. ה-UI היה צריך לתקשר מצב ממרחק 2 מטר — צבע, מיקום, תנועה. כל דבר שדרש קריאה היה כישלון.'
        }
      },
      {
        heading: { en: 'Outcome', he: 'תוצאה' },
        body: {
          en: 'Rolled out to 4 chains across 8 countries. Average order-to-door time cut by 11%. The "color of the next pizza on the conveyor" became the single signal the entire kitchen reacted to.',
          he: 'הושק ב-4 רשתות ב-8 מדינות. זמן ההזמנה-עד-הדלת הממוצע ירד ב-11%. "צבע הפיצה הבאה על המסוע" הפך לאות היחיד שכל המטבח הגיב אליו.'
        }
      }
    ]
  },
  {
    id: 'ezer',
    tag: { en: 'Civic Tech · Mobile', he: 'טק אזרחי · מובייל' },
    title: { en: 'Volunteer Transportation App', he: 'אפליקציית הסעות התנדבותיות' },
    meta: 'Ezer Lehaim · 2023–2024 · Pro-bono',
    summary: {
      en: 'A pro-bono platform connecting hospital visitors with free rides from volunteer drivers — expanded after October 7th to move soldiers and deliver supplies to military bases. Built for the people on both sides of a hard ride.',
      he: 'פלטפורמת פרו-בונו המחברת בין מבקרים בבתי חולים לנסיעות חינם מנהגים מתנדבים — שהורחבה לאחר השבעה באוקטובר להסעת חיילים ולמשלוח ציוד לבסיסים. בנויה עבור האנשים בשני צידי הנסיעה הקשה.'
    },
    role: { en: 'Volunteer Lead Designer', he: 'מעצב ראשי מתנדב' },
    duration: { en: '9 months · evenings & weekends', he: '9 חודשים · ערבים וסופי שבוע' },
    platform: { en: 'iOS · Android', he: 'iOS · אנדרואיד' },
    caseStudy: {
      hero: {
        year: '2023–2024',
        overview: {
          en: [
            'Ezer Lehaim is a volunteer-based transportation service connecting hospital visitors with free rides provided by volunteer drivers. I designed the full digital platform — a passenger booking app, a driver management app and a web-based admin dashboard — on a completely voluntary, pro-bono basis.',
            'Following October 7th, 2023, the scope expanded significantly. The service began providing transportation for soldiers and delivering packages and food to military bases, requiring urgent new features and a redesigned management system to handle the increased operational complexity.'
          ],
          he: [
            'עזר לחיים הוא שירות הסעות התנדבותי המחבר בין מבקרים בבתי חולים לנסיעות חינם מנהגים מתנדבים. עיצבתי את הפלטפורמה הדיגיטלית המלאה — אפליקציית הזמנה לנוסע, אפליקציית ניהול לנהג ולוח ניהול מבוסס-ווב — על בסיס התנדבותי לחלוטין, פרו-בונו.',
            'לאחר השבעה באוקטובר 2023, היקף התרחב משמעותית. השירות החל לספק הסעות לחיילים ולמשלוח חבילות ומזון לבסיסים צבאיים, מה שדרש פיצ׳רים חדשים דחופים ומערכת ניהול מעוצבת מחדש כדי להתמודד עם המורכבות התפעולית הגוברת.'
          ]
        },
        groups: [
          { label: { en: 'Project', he: 'פרויקט' }, items: [
            { en: 'Product Designer (Pro-bono)', he: 'מעצב מוצר (פרו-בונו)' },
            { en: 'Ezer Lehaim', he: 'עזר לחיים' },
            { en: '2023–2024', he: '2023–2024' }
          ] },
          { label: { en: 'Products', he: 'מוצרים' }, items: [
            { en: 'Passenger App', he: 'אפליקציית נוסע' },
            { en: 'Driver App', he: 'אפליקציית נהג' },
            { en: 'Admin Dashboard', he: 'לוח ניהול' }
          ] },
          { label: { en: 'Tools', he: 'כלים' }, items: [
            { en: 'Figma', he: 'Figma' }
          ] },
          { label: { en: 'Deliverables', he: 'תוצרים' }, items: [
            { en: 'UX research', he: 'מחקר UX' },
            { en: 'User flows', he: 'זרימות משתמש' },
            { en: 'Wireframes', he: 'אבי-טיפוס סכמטיים' },
            { en: 'Hi-fi prototypes', he: 'אבי-טיפוס ברזולוציה גבוהה' },
            { en: 'Developer handoff', he: 'מסירה למפתחים' }
          ] }
        ]
      },
      blocks: [
        {
          type: 'statement', variant: 'problem',
          label: { en: 'The Problem', he: 'הבעיה' },
          text: {
            en: 'The existing platform was a minimal web form with no real-time tracking, no driver coordination and no structured assignment system. Volunteer coordinators managed rides manually over WhatsApp and phone calls. Passengers had no visibility into whether a driver had been assigned or when they would arrive. After October 7th, the volume of requests and the diversity of ride types — hospital visits, soldier transport, military deliveries — made the manual system unsustainable.',
            he: 'הפלטפורמה הקיימת הייתה טופס ווב מינימלי ללא מעקב בזמן אמת, ללא תיאום נהגים וללא מערכת הקצאה מובנית. מתאמי המתנדבים ניהלו נסיעות ידנית דרך וואטסאפ ושיחות טלפון. לנוסעים לא הייתה נראות האם הוקצה נהג או מתי יגיע. לאחר השבעה באוקטובר, נפח הבקשות ומגוון סוגי הנסיעות — ביקורים בבתי חולים, הסעת חיילים, משלוחים צבאיים — הפכו את המערכת הידנית לבלתי בר-קיימא.'
          }
        },
        {
          type: 'text',
          label: { en: 'The Solution', he: 'הפתרון' },
          heading: { en: 'Three products, one operational layer', he: 'שלושה מוצרים, שכבה תפעולית אחת' },
          body: {
            en: 'I designed three connected products sharing a single operational layer. The Passenger App let passengers book rides, select pickup and destination, track driver location in real time and receive status updates. The Driver App gave volunteers a structured feed of available ride requests, turn-by-turn navigation and completion confirmation. The Admin Dashboard gave coordinators real-time visibility into all active rides, automated volunteer matching and instant communication tools.',
            he: 'עיצבתי שלושה מוצרים מחוברים שחולקים שכבה תפעולית אחת. אפליקציית הנוסע איפשרה לנוסעים להזמין נסיעות, לבחור איסוף ויעד, לעקוב אחר מיקום הנהג בזמן אמת ולקבל עדכוני סטטוס. אפליקציית הנהג נתנה למתנדבים פיד מובנה של בקשות נסיעה זמינות, ניווט שלב-אחר-שלב ואישור השלמה. לוח הניהול נתן למתאמים נראות בזמן אמת לכל הנסיעות הפעילות, התאמת מתנדבים אוטומטית וכלי תקשורת מיידיים.'
          },
          slot: 'cs-ezer-solution'
        },
        {
          type: 'list',
          label: { en: 'Goals', he: 'יעדים' },
          heading: { en: 'What the platform had to achieve', he: 'מה הפלטפורמה הייתה צריכה להשיג' },
          items: [
            { en: 'Replace manual WhatsApp and phone coordination with a structured digital system', he: 'להחליף תיאום ידני בוואטסאפ וטלפון במערכת דיגיטלית מובנית' },
            { en: 'Give passengers real-time visibility into their ride status', he: 'לתת לנוסעים נראות בזמן אמת לסטטוס הנסיעה שלהם' },
            { en: 'Give drivers a clear, low-friction way to accept and complete requests', he: 'לתת לנהגים דרך ברורה וחסרת-חיכוך לקבל ולהשלים בקשות' },
            { en: 'Give coordinators a live dashboard with all rides, drivers and status in one view', he: 'לתת למתאמים לוח חי עם כל הנסיעות, הנהגים והסטטוס בתצוגה אחת' },
            { en: 'Support new ride types added after October 7th: soldier transport and military deliveries', he: 'לתמוך בסוגי נסיעה חדשים שנוספו לאחר השבעה באוקטובר: הסעת חיילים ומשלוחים צבאיים' },
            { en: 'Design for a non-technical volunteer user base with minimal onboarding', he: 'לעצב עבור בסיס מתנדבים לא-טכני עם הכשרה מינימלית' }
          ]
        },
        {
          type: 'text',
          label: { en: 'User Journey', he: 'מסע המשתמש' },
          heading: { en: 'Certainty for passengers, flexibility for drivers', he: 'וודאות לנוסעים, גמישות לנהגים' },
          body: {
            en: 'I mapped three parallel journeys — passenger, driver and coordinator — and identified where their needs created tension. The most critical tension: passengers needed certainty (when is my driver coming?) while drivers needed flexibility (I can only take a ride now if it’s nearby). Coordinators needed to bridge the gap without becoming a bottleneck. The solution was a structured matching system that proposed assignments to nearby available drivers, with a time window before escalating to the coordinator. This automated the routine cases and freed coordinators to handle the exceptions — primarily the post-October 7th ride types that required human judgment.',
            he: 'מיפיתי שלושה מסעות מקבילים — נוסע, נהג ומתאם — וזיהיתי היכן הצרכים שלהם יצרו מתח. המתח הקריטי ביותר: הנוסעים נזקקו לוודאות (מתי הנהג שלי מגיע?) בעוד הנהגים נזקקו לגמישות (אני יכול לקחת נסיעה עכשיו רק אם היא קרובה). המתאמים נזקקו לגשר על הפער בלי להפוך לצוואר בקבוק. הפתרון היה מערכת התאמה מובנית שהציעה הקצאות לנהגים זמינים סמוכים, עם חלון זמן לפני הסלמה למתאם. זה הפך את המקרים השגרתיים לאוטומטיים ופינה את המתאמים לטפל בחריגים — בעיקר סוגי הנסיעה שלאחר השבעה באוקטובר שדרשו שיקול דעת אנושי.'
          },
          slot: 'cs-ezer-journey'
        },
        {
          type: 'text',
          label: { en: 'Wireframes', he: 'אבי-טיפוס סכמטיים' },
          heading: { en: 'Destination first, time second', he: 'יעד קודם, זמן אחר כך' },
          body: {
            en: 'The passenger booking flow went through four major iterations before reaching its final form. Early wireframes tested a date-and-time picker before address entry, mirroring commercial ride-hailing. Testing revealed that Ezer Lehaim passengers — many of them elderly — were confused by this sequence because they thought in terms of destination first, timing second. Reversing the flow to address entry first, time selection second, reduced booking errors significantly in prototype testing and matched the mental model passengers actually had when requesting a ride.',
            he: 'זרימת ההזמנה לנוסע עברה ארבע איטרציות מרכזיות לפני שהגיעה לצורתה הסופית. אבי-טיפוס מוקדמים בחנו בורר תאריך-ושעה לפני הזנת כתובת, בדימוי לקריאת הנסיעות המסחרית. הבדיקות חשפו שנוסעי עזר לחיים — רבים מהם מבוגרים — התבלבלו מהרצף הזה כי הם חשבו במונחי יעד תחילה וזמן אחר כך. היפוך הזרימה להזנת כתובת תחילה ובחירת זמן אחר כך צימצם משמעותית שגיאות הזמנה בבדיקות האבטיפוס והתאים למודל המנטלי של הנוסעים בעת בקשת נסיעה.'
          },
          slot: 'cs-ezer-wireframes'
        },
        {
          type: 'text',
          label: { en: 'UI Design', he: 'עיצוב ממשק' },
          heading: { en: 'Large targets, RTL-first, nothing decorative', he: 'מטרות גדולות, RTL תחילה, שום דבר דקורטיבי' },
          body: {
            en: 'The Passenger App used large touch targets, high-contrast text and a minimal screen layout throughout. Hebrew RTL was the primary direction, with clear typographic hierarchy and no decorative elements that could distract from the core booking task. The Driver App was designed for use while stationary — accepting an assignment, reviewing pickup details, confirming arrival — never while driving; it intentionally locked out non-essential interactions during active navigation. The Admin Dashboard was a desktop web app for coordinators, showing all active rides on a map alongside a list sorted by departure time, with colour-coded status indicators: waiting for driver, driver assigned, in transit, completed.',
            he: 'אפליקציית הנוסע השתמשה במטרות מגע גדולות, טקסט בניגודיות גבוהה ופריסת מסך מינימלית לאורך. עברית RTL הייתה הכיוון הראשי, עם היררכיה טיפוגרפית ברורה וללא אלמנטים דקורטיביים שעלולים להסיח ממשימת ההזמנה המרכזית. אפליקציית הנהג תוכננה לשימוש בעמידה — קבלת הקצאה, סקירת פרטי איסוף, אישור הגעה — לעולם לא בנהיגה; היא נעלה במכוון אינטראקציות לא-חיוניות במהלך ניווט פעיל. לוח הניהול היה אפליקציית ווב לדסקטופ למתאמים, שהציג את כל הנסיעות הפעילות על מפה לצד רשימה ממוינת לפי זמן יציאה, עם מחווני סטטוס מקודדי-צבע: ממתין לנהג, נהג הוקצה, בנסיעה, הושלם.'
          },
          screens: [
            { title: { en: 'Passenger booking, simplified', he: 'הזמנת נוסע, מפושטת' }, desc: { en: 'Large targets, high-contrast text and a destination-first flow built around how elderly passengers actually think.', he: 'מטרות גדולות, טקסט בניגודיות גבוהה וזרימת יעד-תחילה הבנויה סביב אופן החשיבה של נוסעים מבוגרים.' }, slot: 'cs-ezer-screen-1' },
            { title: { en: 'Driver assignment card', he: 'כרטיס הקצאת נהג' }, desc: { en: 'A destination-context line — “Hospital visit · Beilinson” — helps drivers decide before accepting a ride.', he: 'שורת הקשר יעד — “ביקור בבית חולים · בילינסון” — עוזרת לנהגים להחליט לפני קבלת נסיעה.' }, slot: 'cs-ezer-screen-2' },
            { title: { en: 'Coordinator dashboard', he: 'לוח המתאם' }, desc: { en: 'All active rides on a map plus a list sorted by departure time, with colour-coded status from waiting to completed.', he: 'כל הנסיעות הפעילות על מפה ורשימה ממוינת לפי זמן יציאה, עם סטטוס מקודד-צבע מהמתנה ועד הושלם.' }, slot: 'cs-ezer-screen-3' }
          ]
        },
        {
          type: 'text',
          label: { en: 'Usability Testing', he: 'בדיקות שמישות' },
          heading: { en: 'Tested with the people who actually ride', he: 'נבחן עם האנשים שבאמת נוסעים' },
          body: {
            en: 'I tested the passenger app with actual Ezer Lehaim users — including elderly passengers who were regular riders. The most significant finding: the clock-face time picker, standard in most booking apps, was confusing for older users not accustomed to digital time selection. Replacing it with a simple scroll list of time slots eliminated the confusion in subsequent sessions. Driver app testing with active volunteers surfaced a different issue: drivers wanted to see the passenger’s reason for travel before accepting a ride. Adding a brief destination-context line — “Hospital visit · Beilinson Medical Centre” — to the assignment card increased acceptance rates in prototype scenarios.',
            he: 'בחנתי את אפליקציית הנוסע עם משתמשי עזר לחיים אמיתיים — כולל נוסעים מבוגרים שהיו משתמשים קבועים. הממצא המשמעותי ביותר: בורר הזמן בצורת שעון, סטנדרטי ברוב אפליקציות ההזמנה, היה מבלבל עבור משתמשים מבוגרים שלא הורגלו לבחירת זמן דיגיטלית. החלפתו ברשימת גלילה פשוטה של חלונות זמן ביטלה את הבלבול בסשנים הבאים. בדיקת אפליקציית הנהג עם מתנדבים פעילים חשפה בעיה אחרת: הנהגים רצו לראות את סיבת הנסיעה של הנוסע לפני קבלת נסיעה. הוספת שורת הקשר יעד קצרה — “ביקור בבית חולים · המרכז הרפואי בילינסון” — לכרטיס ההקצאה הגדילה את שיעורי הקבלה בתרחישי האבטיפוס.'
          }
        },
        {
          type: 'results',
          label: { en: 'Business Impact', he: 'השפעה עסקית' },
          statement: {
            en: 'A structured digital system that replaced WhatsApp and phone calls — and stood up new ride types within weeks of a national emergency.',
            he: 'מערכת דיגיטלית מובנית שהחליפה וואטסאפ ושיחות טלפון — והקימה סוגי נסיעה חדשים תוך שבועות מתחילת חירום לאומי.'
          },
          metrics: [
            { value: '3 → 1', label: { en: 'manual channels (WhatsApp, phone, spreadsheets) replaced by one connected system', he: 'ערוצים ידניים (וואטסאפ, טלפון, גיליונות) הוחלפו במערכת מחוברת אחת' } },
            { value: 'Weeks', label: { en: 'to stand up soldier-transport and military-delivery ride types after October 7th', he: 'להקים סוגי נסיעה של הסעת חיילים ומשלוחים צבאיים לאחר השבעה באוקטובר' } },
            { value: 'Pro-bono', label: { en: 'designed entirely on a voluntary basis to support a critical community service', he: 'עוצב כולו על בסיס התנדבותי לתמיכה בשירות קהילתי קריטי' } }
          ],
          items: [
            { en: 'Real-time tracking gave passengers certainty of arrival, reducing calls to the coordination centre', he: 'מעקב בזמן אמת נתן לנוסעים וודאות הגעה, והפחית שיחות למוקד התיאום' },
            { en: 'The automated matching system removed the coordinator bottleneck for standard ride requests', he: 'מערכת ההתאמה האוטומטית הסירה את צוואר הבקבוק של המתאם לבקשות נסיעה סטנדרטיות' },
            { en: 'Volunteer driver adoption was high thanks to a simple, low-friction app requiring minimal onboarding', he: 'אימוץ נהגים מתנדבים היה גבוה הודות אפליקציה פשוטה וחסרת-חיכוך שדרשה הכשרה מינימלית' }
          ]
        },
        {
          type: 'reflection',
          label: { en: 'Learnings & Next Steps', he: 'לקחים וצעדים הבאים' },
          heading: { en: 'For non-technical users, more constraints — not fewer', he: 'למשתמשים לא-טכניים, יותר אילוצים — לא פחות' },
          blocks: [
            { title: { en: 'A direct reminder of why design matters', he: 'תזכורת ישירה למה עיצוב חשוב' }, body: { en: 'Every friction point I removed from the booking flow meant a person in a difficult situation — visiting a sick family member, a soldier needing transport — had one less obstacle. The stakes were personal and immediate.', he: 'כל נקודת חיכוך שהסרתי מזרימת ההזמנה הייתה אומרת שאדם במצב קשה — מבקר בן משפחה חולה, חייל הזקוק להסעה — נתקל במכשול אחד פחות. הסיכון היה אישי ומיידי.' } },
            { title: { en: 'Simplicity over comprehensiveness', he: 'פשטות על פני מקיפות' }, body: { en: 'Designing for non-technical users requires more constraints, not fewer. The temptation is to add options and flexibility; the discipline is to remove everything that isn’t essential and trust that simplicity serves users better than comprehensiveness.', he: 'עיצוב למשתמשים לא-טכניים דורש יותר אילוצים, לא פחות. הפיתוי הוא להוסיף אפשרויות וגמישות; המשמעת היא להסיר כל מה שאינו חיוני ולבטוח שהפשטות משרתת את המשתמשים טוב יותר ממקיפות.' } }
          ]
        }
      ]
    },
    sections: [
      {
        heading: { en: 'What was different', he: 'מה היה שונה' },
        body: {
          en: 'Patients are exhausted. Drivers are nervous about saying the wrong thing. The product had to do emotional work — clarifying who needs help, when, and how to behave in the car — without sounding like a checklist.',
          he: 'החולים מותשים. הנהגים חוששים לומר את הדבר הלא נכון. המוצר נדרש לעשות עבודה רגשית — להבהיר מי זקוק לעזרה, מתי, וכיצד להתנהג ברכב — בלי להישמע כמו רשימת תיוג.'
        }
      },
      {
        heading: { en: 'The detail I\'m proudest of', he: 'הפרט שאני הכי גאה בו' },
        body: {
          en: 'A single line that appears on the driver\'s screen before pickup: "Liat just finished her third chemo. She might be quiet." The whole product\'s tone lives in that line.',
          he: 'שורה אחת שמופיעה במסך הנהג לפני האיסוף: "ליאת בדיוק סיימה את הכימותרפיה השלישית. ייתכן שהיא תהיה שקטה." כל הטון של המוצר חי בשורה הזו.'
        }
      }
    ]
  },
  {
    id: 'clalit',
    tag: { en: 'Health Tech · Patient Portal', he: 'בריאות · פורטל מטופלים' },
    title: { en: 'Clalit Online Medical Portal', he: 'פורטל רפואי — כללית אונליין' },
    meta: 'Clalit Health Services · 2011–2013 · UI / UX Designer',
    summary: {
      en: 'The patient portal and mobile apps for Israel\u2019s largest healthcare provider — early digital-health infrastructure that put appointments, results and prescriptions one tap from 4.9 million members.',
      he: 'פורטל המטופלים והאפליקציות הניידות של ספקית הבריאות הגדולה בישראל — תשתית בריאות דיגיטלית מוקדמת שהביאה תורים, תוצאות ומרשמים למרחק הקשה אחת מ-4.9 מיליון חברים.'
    },
    role: { en: 'UI / UX Designer', he: 'מעצב UI / UX' },
    duration: { en: '2011–2013', he: '2011–2013' },
    platform: { en: 'Web portal · iOS · Android', he: 'פורטל ווב · iOS · אנדרואיד' },
    caseStudy: {
      hero: {
        year: '2011–2013',
        overview: {
          en: [
            'Clalit Health Services is Israel\u2019s largest healthcare organisation, serving over 4.9 million members — more than half of the country\u2019s population. As a Product Designer at Clalit, I designed the digital patient portal, the Android and iPhone mobile applications, and unified the two mobile platforms into a consistent, feature-complete experience.',
            'The Clalit Online platform gave patients digital access to appointments, test results, prescriptions, medical records and administrative services — early digital-health infrastructure for one of the world\u2019s largest integrated healthcare systems.'
          ],
          he: [
            'שירותי בריאות כללית הם ארגון הבריאות הגדול בישראל, המשרת מעל 4.9 מיליון חברים — יותר ממחצית אוכלוסיית המדינה. כמעצב מוצר בכללית, עיצבתי את פורטל המטופלים הדיגיטלי, את אפליקציות האנדרואיד והאייפון, ואיחדתי את שתי הפלטפורמות הניידות לחוויה עקבית ומלאת-יכולות.',
            'פלטפורמת כללית אונליין נתנה למטופלים גישה דיגיטלית לתורים, תוצאות בדיקה, מרשמים, רשומות רפואיות ושירותים מנהליים — תשתית בריאות דיגיטלית מוקדמת לאחת ממערכות הבריאות המשולבות הגדולות בעולם.'
          ]
        },
        groups: [
          { label: { en: 'Project', he: 'פרויקט' }, items: [
            { en: 'UI / UX Designer', he: 'מעצב UI / UX' },
            { en: 'Clalit Health Services', he: 'שירותי בריאות כללית' },
            { en: '2011–2013', he: '2011–2013' }
          ] },
          { label: { en: 'Tools', he: 'כלים' }, items: [
            { en: 'Photoshop', he: 'Photoshop' }, { en: 'Illustrator', he: 'Illustrator' }
          ] },
          { label: { en: 'Deliverables', he: 'תוצרים' }, items: [
            { en: 'Web portal design', he: 'עיצוב פורטל ווב' },
            { en: 'iOS app', he: 'אפליקציית iOS' },
            { en: 'Android app', he: 'אפליקציית אנדרואיד' },
            { en: 'Design unification', he: 'איחוד עיצוב' },
            { en: 'Component documentation', he: 'תיעוד רכיבים' }
          ] }
        ]
      },
      blocks: [
        {
          type: 'statement', variant: 'problem',
          label: { en: 'The Problem', he: 'הבעיה' },
          text: {
            en: 'The existing Clalit website was a fragmented collection of disconnected services built by different teams at different times. The Android and iPhone apps had diverged significantly — different features, different visual languages and different interaction patterns — creating inconsistency and user confusion across platforms. Patients had no clear single starting point for managing their healthcare digitally.',
            he: 'אתר כללית הקיים היה אוסף מפוצל של שירותים מנותקים שנבנו בידי צוותים שונים בזמנים שונים. אפליקציות האנדרואיד והאייפון התפצלו משמעותית — פיצ\u2019רים שונים, שפות חזותיות שונות ודפוסי אינטראקציה שונים — מה שיצר חוסר עקביות ובלבול משתמשים בין הפלטפורמות. למטופלים לא הייתה נקודת התחלה אחת ברורה לניהול הבריאות שלהם דיגיטלית.'
          }
        },
        {
          type: 'text',
          label: { en: 'The Solution', he: 'הפתרון' },
          heading: { en: 'Architecture built around the patient, not the org chart', he: 'ארכיטקטורה סביב המטופל, לא תרשים הארגון' },
          body: {
            en: 'I redesigned the patient portal with a unified information architecture centred on the patient\u2019s immediate health needs, not on Clalit\u2019s internal service categories. I unified the Android and iPhone apps around a shared feature set and a consistent design language. Key services — appointments, test results, prescriptions and a family health overview — were surfaced in the primary navigation for immediate access.',
            he: 'עיצבתי מחדש את פורטל המטופלים עם ארכיטקטורת מידע מאוחדת הממוקדת בצרכי הבריאות המיידיים של המטופל, ולא בקטגוריות השירות הפנימיות של כללית. איחדתי את אפליקציות האנדרואיד והאייפון סביב מערך פיצ\u2019רים משותף ושפת עיצוב עקבית. שירותי מפתח — תורים, תוצאות בדיקה, מרשמים וסקירת בריאות משפחתית — הוצגו בניווט הראשי לגישה מיידית.'
          },
          slot: 'cs-clalit-solution'
        },
        {
          type: 'list',
          label: { en: 'Goals', he: 'יעדים' },
          heading: { en: 'What the redesign had to achieve', he: 'מה העיצוב מחדש היה צריך להשיג' },
          items: [
            { en: 'Create a unified entry point for all digital patient services', he: 'ליצור נקודת כניסה מאוחדת לכל שירותי המטופל הדיגיטליים' },
            { en: 'Standardise the Android and iPhone apps around a consistent experience and shared feature set', he: 'לתקנן את אפליקציות האנדרואיד והאייפון סביב חוויה עקבית ומערך פיצ\u2019רים משותף' },
            { en: 'Surface the most frequently needed services — appointments, results, prescriptions — within one tap', he: 'להציג את השירותים הנדרשים ביותר — תורים, תוצאות, מרשמים — במרחק הקשה אחת' },
            { en: 'Design for a broad patient population including elderly users with limited digital literacy', he: 'לעצב עבור אוכלוסיית מטופלים רחבה כולל משתמשים מבוגרים עם אוריינות דיגיטלית מוגבלת' },
            { en: 'Build a family health overview enabling parents to manage children\u2019s health alongside their own', he: 'לבנות סקירת בריאות משפחתית המאפשרת להורים לנהל את בריאות הילדים לצד שלהם' },
            { en: 'Establish a design standard that subsequent digital health features could build on', he: 'לבסס סטנדרט עיצוב שפיצ\u2019רים דיגיטליים מאוחרים יוכלו להתבסס עליו' }
          ]
        },
        {
          type: 'text',
          label: { en: 'User Journey', he: 'מסע המשתמש' },
          heading: { en: 'One authenticated session, end to end', he: 'מפגש מאומת אחד, מקצה לקצה' },
          body: {
            en: 'I mapped the most common patient journeys: booking a specialist appointment after a GP referral, checking test results and understanding what they meant, renewing a prescription and requesting a referral. Each journey previously involved 3–5 interactions with different Clalit systems accessed through separate URLs or in-person visits. The redesign unified these inside a single authenticated session — a patient could receive a test-result notification, review the result, book a follow-up appointment and request a prescription renewal without leaving the portal.',
            he: 'מיפיתי את מסעות המטופל הנפוצים ביותר: קביעת תור למומחה לאחר הפניה מרופא משפחה, בדיקת תוצאות והבנת משמעותן, חידוש מרשם ובקשת הפניה. כל מסע כלל קודם 3–5 אינטראקציות עם מערכות כללית שונות שאליהן ניגשו דרך כתובות נפרדות או ביקורים פיזיים. העיצוב מחדש איחד אותן בתוך מפגש מאומת אחד — מטופל יכול לקבל התראה על תוצאת בדיקה, לסקור את התוצאה, לקבוע תור מעקב ולבקש חידוש מרשם בלי לצאת מהפורטל.'
          },
          slot: 'cs-clalit-journey'
        },
        {
          type: 'text',
          label: { en: 'Wireframes', he: 'אבי-טיפוס סכמטיים' },
          heading: { en: 'Status before menu', he: 'סטטוס לפני תפריט' },
          body: {
            en: 'The homepage wireframe went through the most iterations. Early versions tested a category-based navigation model — appointments, results, records, services. User testing quickly revealed that patients wanted to see their personal health status immediately, not a menu of categories. The final homepage introduced a personalised overview: next upcoming appointment, most recent test result, active prescriptions and a family health panel for patients with registered family members. Category navigation remained available but secondary to the contextual personal summary.',
            he: 'אב-הטיפוס של דף הבית עבר את מירב האיטרציות. גרסאות מוקדמות בחנו מודל ניווט מבוסס-קטגוריות — תורים, תוצאות, רשומות, שירותים. בדיקות משתמשים חשפו במהירות שמטופלים רצו לראות את מצב הבריאות האישי שלהם מיד, לא תפריט של קטגוריות. דף הבית הסופי הציג סקירה מותאמת אישית: התור הקרוב הבא, תוצאת הבדיקה האחרונה, מרשמים פעילים ופאנל בריאות משפחתי למטופלים עם בני משפחה רשומים. ניווט הקטגוריות נשאר זמין אך משני לסיכום האישי ההקשרי.'
          },
          slot: 'cs-clalit-wireframes'
        },
        {
          type: 'text',
          label: { en: 'UI Design', he: 'עיצוב ממשק' },
          heading: { en: 'Plain language, where it matters most', he: 'שפה פשוטה, היכן שזה הכי חשוב' },
          body: {
            en: 'The portal used a clean, accessible visual language with high-contrast text, large interactive targets and a clear typographic hierarchy. Medical information — particularly test results — was presented with plain-language explanations alongside clinical values, reducing anxiety and misinterpretation. The mobile apps shared a consistent bottom navigation with five primary sections: Home, Appointments, Results, Prescriptions and Account. The iPhone and Android versions used platform-native patterns for standard interactions while maintaining visual consistency across both. The family health overview displayed each registered member as a card on the homepage, surfacing their next appointment and any pending actions without navigating into their individual records.',
            he: 'הפורטל השתמש בשפה חזותית נקייה ונגישה עם טקסט בניגודיות גבוהה, מטרות אינטראקציה גדולות והיררכיה טיפוגרפית ברורה. מידע רפואי — בפרט תוצאות בדיקה — הוצג עם הסברים בשפה פשוטה לצד ערכים קליניים, מה שהפחית חרדה ופרשנות שגויה. האפליקציות הניידות חלקו ניווט תחתון עקבי עם חמישה מקטעים ראשיים: בית, תורים, תוצאות, מרשמים וחשבון. גרסאות האייפון והאנדרואיד השתמשו בדפוסים נייטיב לפלטפורמה לאינטראקציות סטנדרטיות תוך שמירה על עקביות חזותית בשתיהן. סקירת הבריאות המשפחתית הציגה כל בן משפחה רשום ככרטיס בדף הבית, וחשפה את התור הבא שלו וכל פעולה ממתינה בלי לנווט לרשומות הבודדות שלו.'
          },
          screens: [
            { title: { en: 'Personalised health overview', he: 'סקירת בריאות מותאמת אישית' }, desc: { en: 'Next appointment, latest result, active prescriptions and a family panel — status first, menus second.', he: 'תור הבא, תוצאה אחרונה, מרשמים פעילים ופאנל משפחתי — סטטוס קודם, תפריטים אחר כך.' }, slot: 'cs-clalit-screen-1' },
            { title: { en: 'Plain-language results', he: 'תוצאות בשפה פשוטה' }, desc: { en: '\u201cYour results are within normal range\u201d first, with a \u201cView full results\u201d expansion for the clinical detail.', he: '\u201cהתוצאות שלך בטווח התקין\u201d קודם, עם הרחבת \u201cצפייה בתוצאות המלאות\u201d לפירוט הקליני.' }, slot: 'cs-clalit-screen-2' },
            { title: { en: 'Unified mobile navigation', he: 'ניווט נייד מאוחד' }, desc: { en: 'One bottom nav — Home, Appointments, Results, Prescriptions, Account — consistent across iPhone and Android.', he: 'ניווט תחתון אחד — בית, תורים, תוצאות, מרשמים, חשבון — עקבי באייפון ובאנדרואיד.' }, slot: 'cs-clalit-screen-3' }
          ]
        },
        {
          type: 'text',
          label: { en: 'Usability Testing', he: 'בדיקות שמישות' },
          heading: { en: 'One design, two very different users', he: 'עיצוב אחד, שני משתמשים שונים מאוד' },
          body: {
            en: 'Testing with patients across age groups revealed a consistent pattern: younger patients prioritised speed and self-service, while older patients prioritised clarity and confidence. A single design had to serve both. The solution was a progressive information model. Test results displayed a clear plain-language summary first — \u201cYour results are within normal range\u201d — with a \u201cView full results\u201d expansion for patients who wanted the clinical detail. This satisfied the speed need of younger users and the anxiety-reduction need of older users within the same interface.',
            he: 'בדיקות עם מטופלים מקבוצות גיל שונות חשפו דפוס עקבי: מטופלים צעירים תיעדפו מהירות ושירות עצמי, בעוד מטופלים מבוגרים תיעדפו בהירות וביטחון. עיצוב יחיד היה צריך לשרת את שניהם. הפתרון היה מודל מידע מדורג. תוצאות בדיקה הציגו תחילה סיכום ברור בשפה פשוטה — \u201cהתוצאות שלך בטווח התקין\u201d — עם הרחבת \u201cצפייה בתוצאות המלאות\u201d למטופלים שרצו את הפירוט הקליני. זה סיפק את צורך המהירות של המשתמשים הצעירים ואת צורך הפחתת החרדה של המבוגרים באותו ממשק.'
          }
        },
        {
          type: 'results',
          label: { en: 'Business Impact', he: 'השפעה עסקית' },
          statement: {
            en: 'Foundational digital-health infrastructure — the architecture later Clalit redesigns were built directly upon.',
            he: 'תשתית בריאות דיגיטלית בסיסית — הארכיטקטורה שעיצובים מאוחרים של כללית נבנו ישירות עליה.'
          },
          metrics: [
            { value: '4.9M', label: { en: 'members served — more than half of Israel\u2019s population', he: 'חברים שהמערכת משרתת — יותר ממחצית אוכלוסיית ישראל' } },
            { value: 'iOS + Android', label: { en: 'apps unified around a shared feature set, ending the cross-platform feature gap', he: 'אפליקציות אוחדו סביב מערך פיצ\u2019רים משותף, וסגרו את פער הפיצ\u2019רים בין הפלטפורמות' } },
            { value: '2012 baseline', label: { en: 'design specifications later Clalit website redesigns built directly upon', he: 'מפרטי העיצוב שעיצובים מאוחרים של אתר כללית נבנו ישירות עליהם' } }
          ],
          items: [
            { en: 'The portal became the foundational infrastructure for Clalit\u2019s subsequent digital-health expansion', he: 'הפורטל הפך לתשתית הבסיסית להתרחבות הבריאות הדיגיטלית המאוחרת של כללית' },
            { en: 'A family health overview let parents manage their entire household\u2019s care from one authenticated session', he: 'סקירת בריאות משפחתית איפשרה להורים לנהל את הטיפול של כל משק הבית ממפגש מאומת אחד' },
            { en: 'Plain-language result presentation reduced the volume of follow-up calls to clinics for clarification', he: 'הצגת תוצאות בשפה פשוטה הפחיתה את נפח שיחות ההמשך למרפאות להבהרה' }
          ]
        },
        {
          type: 'reflection',
          label: { en: 'Learnings & Next Steps', he: 'לקחים וצעדים הבאים' },
          heading: { en: 'In healthcare, trust is the primary UX metric', he: 'בבריאות, אמון הוא מדד ה-UX הראשי' },
          blocks: [
            { title: { en: 'Never assume the starting point', he: 'לעולם לא להניח את נקודת ההתחלה' }, body: { en: 'A 70-year-old booking their first online appointment and a 25-year-old checking results on a lunch break are both valid users. Designing for healthcare in 2011 meant designing for a population with widely varying digital confidence — the design had to work for both simultaneously.', he: 'בן 70 הקובע את התור המקוון הראשון שלו ובן 25 הבודק תוצאות בהפסקת הצהריים הם שניהם משתמשים לגיטימיים. עיצוב לבריאות ב-2011 פירושו עיצוב עבור אוכלוסייה עם ביטחון דיגיטלי משתנה מאוד — העיצוב היה צריך לעבוד עבור שניהם בו-זמנית.' } },
            { title: { en: 'Usefulness is not enough', he: 'תועלת אינה מספיקה' }, body: { en: 'In healthcare, trust is the primary UX metric. Every decision — the tone of the copy, the placement of the help link, the plain-language result summary — either built or eroded patient trust. The system also has to feel safe.', he: 'בבריאות, אמון הוא מדד ה-UX הראשי. כל החלטה — הטון של הטקסט, מיקום קישור העזרה, סיכום התוצאה בשפה פשוטה — או בנתה או שחקה את אמון המטופל. המערכת גם צריכה להרגיש בטוחה.' } }
          ]
        }
      ]
    },
    sections: [
      {
        heading: { en: 'The scale', he: 'קנה המידה' },
        body: {
          en: 'Clalit serves more than half of Israel — 4.9 million members. The website had grown into a patchwork of disconnected services, and the iPhone and Android apps had drifted into two different products. The job was to make one coherent front door.',
          he: 'כללית משרתת יותר ממחצית ישראל — 4.9 מיליון חברים. האתר הפך לטלאי של שירותים מנותקים, ואפליקציות האייפון והאנדרואיד נסחפו לשני מוצרים שונים. המשימה הייתה ליצור דלת כניסה קוהרנטית אחת.'
        }
      },
      {
        heading: { en: 'The principle', he: 'העיקרון' },
        body: {
          en: 'Patients think in tasks — "see my results," "reschedule my appointment" — not in departments. The whole information architecture was rebuilt around task-based thinking, with a personalised health overview replacing the old menu of categories.',
          he: 'מטופלים חושבים במשימות — "לראות את התוצאות שלי", "לשנות את התור שלי" — לא במחלקות. כל ארכיטקטורת המידע נבנתה מחדש סביב חשיבה מבוססת-משימות, עם סקירת בריאות מותאמת אישית שהחליפה את תפריט הקטגוריות הישן.'
        }
      }
    ]
  },
  {
    id: 'carestream',
    tag: { en: 'Health Tech · Enterprise', he: 'בריאות · ארגוני' },
    title: { en: 'Carestream RIS', he: 'מערכת תזמון רדיולוגיה' },
    subtitle: { en: 'Redesigning a radiology scheduling system used by hospital staff across 7 workflow areas', he: 'עיצוב מחדש של מערכת תזמון רדיולוגיה לצוותי בית חולים על פני 7 תחומי עבודה' },
    meta: 'Carestream · Product Designer',
    summary: {
      en: 'Redesigning a radiology scheduling and order management tool used by hospital staff — replacing dense, disconnected views with one clear, consolidated workflow.',
      he: 'עיצוב מחדש של מערכת תזמון וניהול הזמנות רדיולוגיה לצוותי בית חולים — החלפת תצוגות צפופות ומנותקות בזרימת עבודה אחת ברורה ומאוחדת.'
    },
    role: { en: 'Product Designer', he: 'מעצב מוצר' },
    duration: { en: 'Web application redesign', he: 'עיצוב מחדש של יישום רשת' },
    platform: { en: 'Web · Desktop', he: 'ווב · דסקטופ' },
    caseStudy: {
      hero: {
        year: '',
        image: 'uploads/Gemini_Generated_Image_6b2w0x6b2w0x6b2w.png',
        overview: {
          en: [
            'Carestream RIS is used by hospital scheduling staff every hour of their shift. The legacy version had dense, inaccessible tables, colour-only status cues and a workflow that forced staff to jump between disconnected screens to complete a single booking. I led the end-to-end redesign from wireframe audit through high-fidelity approval.'
          ],
          he: [
            'Carestream RIS הוא כלי תזמון וניהול הזמנות שבו משתמשים צוותי בית חולים לקביעת בדיקות הדמיה, ניהול רשומות מטופלים ומעקב אחר זרימות עבודה רדיולוגיות.',
            'למערכת המקורית היו שתי בעיות שפעלו אחת נגד השנייה: עיצוב חזותי מיושן עם טבלאות צפופות והיררכיה חלשה, וזרימת עבודה שאילצה את הצוות לקפוץ בין תצוגות מנותקות כדי להשלים משימות בסיסיות.'
          ]
        },
        groups: [
          { label: { en: 'Project', he: 'פרויקט' }, items: [
            { en: 'Product Designer', he: 'מעצב מוצר' },
            { en: 'Carestream', he: 'Carestream' }
          ] },
          { label: { en: 'Tools', he: 'כלים' }, items: [
            { en: 'Figma', he: 'Figma' }
          ] },
          { label: { en: 'Deliverables', he: 'תוצרים' }, items: [
            { en: 'Wireframe audit', he: 'ביקורת אבי-טיפוס' },
            { en: 'Workflow consolidation', he: 'איחוד זרימות עבודה' },
            { en: 'Visual system', he: 'מערכת חזותית' },
            { en: 'Hi-fi prototypes', he: 'אבי-טיפוס ברזולוציה גבוהה' }
          ] }
        ]
      },
      blocks: [
        {
          type: 'statement', variant: 'problem',
          label: { en: 'The Problem', he: 'הבעיה' },
          mediaSide: 'right',
          slot: 'cs-carestream-problem',
          titleStatement: {
            en: 'A clunky interface slowing down patient care.',
            he: 'ממשק מסורבל שמאט את הטיפול במטופלים.'
          },
          caption: { en: 'Before: Legacy Carestream RIS', he: 'לפני: Carestream RIS מדור קודם' },
          text: {
            en: 'The original system had two problems working against each other. Visually, dense flat tables and colour-only status signals made scanning a 20+ patient worklist slow and error-prone. Structurally, booking an exam meant jumping between disconnected views. Actions that belonged together were spread across separate screens.',
            he: 'למערכת המקורית היו שתי בעיות שפעלו אחת נגד השנייה. חזותית, טבלאות שטוחות צפופות ואותות סטטוס מבוססי-צבע בלבד הפכו סריקה של רשימת עבודה עם 20+ מטופלים לאיטית ומועדת לטעויות. מבנית, קביעת בדיקה חייבה מעבר בין תצוגות מנותקות. פעולות ששייכות יחד היו מפוזרות על פני מסכים נפרדים.'
          }
        },
        {
          type: 'text',
          label: { en: 'Process', he: 'תהליך' },
          heading: { en: 'Wireframe audit, workflow consolidation, visual system', he: 'ביקורת אבי-טיפוס, איחוד זרימות עבודה, מערכת חזותית' },
          body: {
            en: 'I started with the existing wireframes to map every step in the scheduling flow, with user research and stakeholder workshops informing each decision. I broke down the original screens — Orders for Schedule, Scheduled Today, Edit Schedule — to find where users lost time or got confused. Then I redesigned the navigation so patient details, scheduling, and order data lived in one connected view instead of scattered tabs. Finally, I introduced clear typography hierarchy, consistent colour coding for status and priority, and tighter grid alignment across every screen. Each stage fed directly into the next: the audit exposed the structural gaps, the restructure fixed navigation, and the visual system made the result usable for everyone, including staff with colour vision differences.',
            he: 'התחלתי עם אבי-הטיפוס הקיימים כדי למפות כל שלב בזרימת התזמון, כשמחקר משתמשים וסדנאות בעלי עניין הנחו כל החלטה. פירקתי את המסכים המקוריים — הזמנות לתזמון, מתוזמנים היום, עריכת תזמון — כדי למצוא היכן המשתמשים איבדו זמן או התבלבלו. לאחר מכן עיצבתי מחדש את הניווט כך שפרטי מטופל, תזמון ונתוני הזמנה חיו בתצוגה מחוברת אחת במקום בטאבים מפוזרים. לבסוף, הצגתי היררכיית טיפוגרפיה ברורה, קידוד צבעים עקבי לסטטוס ועדיפות, ויישור גריד הדוק יותר בכל מסך. כל שלב הזין ישירות את הבא: הביקורת חשפה את הפערים המבניים, השחזור תיקן את הניווט, והמערכת החזותית הפכה את התוצאה לשמישה לכולם, כולל צוות עם שונות בראיית צבעים.'
          }
        },
        {
          type: 'text',
          label: { en: 'Navigation', he: 'ניווט' },
          heading: { en: 'Three clear modes instead of a buried menu', he: 'שלושה מצבים ברורים במקום תפריט קבור' },
          mediaSide: 'right',
          slot: 'cs-carestream-nav',
          body: {
            en: 'The old version buried key actions inside a side menu with little structure. I reorganized it around three clear modes — Scheduling, Confirmation, and Exams — each with a visible count badge so staff know what needs attention at a glance.',
            he: 'הגרסה הישנה הסתירה פעולות מפתח בתוך תפריט צד ללא מבנה ברור. ארגנתי מחדש סביב שלושה מצבים ברורים — תזמון, אישור ובדיקות — כל אחד עם תג ספירה נראה כדי שהצוות ידע מה דורש תשומת לב במבט אחד.'
          }
        },
        {
          type: 'text',
          label: { en: 'Patient Record', he: 'רשומת מטופל' },
          heading: { en: 'Persistent context while scheduling', he: 'הקשר קבוע בזמן תזמון' },
          mediaSide: 'left',
          slot: 'cs-carestream-patient',
          body: {
            en: 'Patient info, flags — mobility, allergies, isolation — and history used to compete for space. I gave the patient panel a fixed, persistent position so staff never lose context while scheduling.',
            he: 'פרטי מטופל, דגלים — ניידות, אלרגיות, בידוד — והיסטוריה התחרו על מקום. נתתי לפאנל המטופל מיקום קבוע ומתמשך כך שהצוות לא מאבד הקשר בזמן תזמון.'
          }
        },
        {
          type: 'text',
          label: { en: 'Scheduling Grid', he: 'רשת תזמון' },
          heading: { en: 'Clearer time blocks, colour-coded rooms', he: 'בלוקי זמן ברורים יותר, חדרים מקודדי צבע' },
          mediaSide: 'right',
          slot: 'cs-carestream-grid',
          body: {
            en: 'The exam booking calendar was hard to scan, with thin rows and low contrast. I redesigned it with clearer time blocks, colour-coded room availability, and a cleaner procedure selection panel.',
            he: 'לוח השנה לקביעת בדיקות היה קשה לסריקה, עם שורות דקות וניגודיות נמוכה. עיצבתי מחדש עם בלוקי זמן ברורים יותר, זמינות חדרים מקודדת צבע ופאנל בחירת פרוצדורה נקי יותר.'
          }
        },
        {
          type: 'text',
          label: { en: 'Status & Priority', he: 'סטטוס ועדיפות' },
          heading: { en: 'Urgency visible in under a second', he: 'דחיפות נראית תוך פחות משנייה' },
          mediaSide: 'left',
          slot: 'cs-carestream-status',
          body: {
            en: 'Flags like Stat, Urgent, and Routine were inconsistent across screens. I standardized colour and iconography so anyone glancing at the worklist understands urgency in under a second.',
            he: 'דגלים כמו Stat, Urgent ו-Routine היו לא עקביים בין מסכים. תקננתי צבע ואיקונוגרפיה כך שכל מי שמציץ ברשימת העבודה מבין דחיפות תוך פחות משנייה.'
          }
        },
        {
          type: 'results',
          label: { en: 'Outcomes', he: 'תוצאות' },
          statement: {
            en: 'A foundation that scales cleanly as new modules get added.',
            he: 'בסיס שמתרחב בצורה נקייה ככל שמודולים חדשים מתווספים.'
          },
          body: {
            en: 'Staff using the tool daily benefit from fewer screen switches to complete a booking. A consistent visual language reduces the mental load of scanning dense patient lists. The navigation structure maps to how the work actually flows.',
            he: 'צוותים שמשתמשים בכלי מדי יום נהנים מפחות החלפות מסך להשלמת הזמנה. שפה חזותית עקבית מפחיתה את העומס המנטלי בסריקת רשימות מטופלים צפופות. מבנה הניווט משקף את האופן שבו העבודה באמת זורמת.'
          },
          metrics: [
            { value: '3 → 1', label: { en: 'screen switches to complete a booking, reduced from 3 to 1', he: 'החלפות מסך להשלמת הזמנה, צומצמו מ-3 ל-1' } },
            { value: '< 1s', label: { en: 'urgency recognition — standardized colour and iconography across all screens', he: 'זיהוי דחיפות — צבע ואיקונוגרפיה מתוקננים בכל המסכים' } }
          ],
          items: [
            { en: 'Fewer screen switches to complete a booking — patient details, scheduling, and orders in one view', he: 'פחות החלפות מסך להשלמת הזמנה — פרטי מטופל, תזמון והזמנות בתצוגה אחת' },
            { en: 'Consistent visual language reduces the mental load of scanning dense patient lists', he: 'שפה חזותית עקבית מפחיתה את העומס המנטלי בסריקת רשימות מטופלים צפופות' },
            { en: 'Redesign gives Carestream a foundation that scales cleanly as new modules get added', he: 'העיצוב מחדש נותן ל-Carestream בסיס שמתרחב בצורה נקייה ככל שמודולים חדשים מתווספים' }
          ]
        },
        {
          type: 'reflection',
          label: { en: 'Learnings', he: 'לקחים' },
          heading: { en: 'Density is not the enemy — confusion is', he: 'צפיפות אינה האויב — בלבול כן' },
          blocks: [
            { title: { en: 'Respecting density', he: 'כיבוד צפיפות' }, body: { en: 'Hospital scheduling screens are inherently dense. The goal was never to remove information — it was to give every element a clear role in the visual hierarchy so that density becomes scannable instead of overwhelming.', he: 'מסכי תזמון בית חולים הם צפופים מטבעם. המטרה מעולם לא הייתה להסיר מידע — אלא לתת לכל אלמנט תפקיד ברור בהיררכיה החזותית כך שצפיפות הופכת לסריקה במקום להצפה.' } },
            { title: { en: 'Working from wireframes', he: 'עבודה מאבי-טיפוס' }, body: { en: 'Starting from existing wireframes gave me a structural baseline to audit against, rather than starting from a blank screen. The audit revealed problems that user interviews alone would not have surfaced — small friction points that compound across hundreds of daily bookings.', he: 'התחלה מאבי-טיפוס קיימים במקום מקנבס ריק אפשרה לי לראות את זרימת העבודה האמיתית לפני עיצובה מחדש. הביקורת חשפה בעיות שראיונות משתמשים לבדם לא היו מעלים — נקודות חיכוך קטנות שמצטברות לאורך מאות הזמנות יומיות.' } }
          ]
        }
      ]
    },
    sections: [
      {
        heading: { en: 'The problem', he: 'הבעיה' },
        body: {
          en: 'A dated visual design and a fragmented workflow forced hospital staff to jump between disconnected views just to book an imaging exam. Dense tables and weak hierarchy made every screen hard to scan fast.',
          he: 'עיצוב חזותי מיושן וזרימת עבודה מפוצלת אילצו צוותי בית חולים לקפוץ בין תצוגות מנותקות רק כדי לקבוע בדיקת הדמיה. טבלאות צפופות והיררכיה חלשה הקשו על סריקה מהירה של כל מסך.'
        }
      },
      {
        heading: { en: 'Approach', he: 'גישה' },
        body: {
          en: 'Wireframe audit to find where users lost time, workflow consolidation to bring patient details and scheduling into one view, and a visual system with clear typography hierarchy and consistent colour coding.',
          he: 'ביקורת אבי-טיפוס למציאת מקומות שבהם משתמשים איבדו זמן, איחוד זרימות עבודה לשילוב פרטי מטופל ותזמון בתצוגה אחת, ומערכת חזותית עם היררכיית טיפוגרפיה ברורה וקידוד צבעים עקבי.'
        }
      },
      {
        heading: { en: 'Outcome', he: 'תוצאה' },
        body: {
          en: 'Fewer screen switches per booking, a consistent visual language that reduces scanning effort, and a scalable design foundation ready for new Carestream modules.',
          he: 'פחות החלפות מסך להזמנה, שפה חזותית עקבית שמפחיתה מאמץ סריקה, ובסיס עיצוב מתרחב מוכן למודולים חדשים של Carestream.'
        }
      }
    ]
  }
];

window.PORTFOLIO = { ART, PROJECTS };
