import type { Project } from '../types/portfolio';

export const UNIT5_CATEGORY = 'โมเดลที่ใช้ออกแบบเชิงวัตถุ หน่วยการเรียนรู้ที่ 5';
export const ONLINE_QUIZ_CATEGORY = 'แบบทดสอบออนไลน์';

export const ONLINE_QUIZ_PROJECT = {
  id: 'unit6-online-ooad-quiz',
  title: 'แบบทดสอบออนไลน์ OOAD',
  slug: 'online-ooad-quiz',
  short_description: 'แบบทดสอบออนไลน์วิชาการวิเคราะห์และออกแบบระบบเชิงวัตถุ หน่วยที่ 1–5',
  description: 'ทำแบบทดสอบหลังเรียนวิชาการวิเคราะห์และออกแบบระบบเชิงวัตถุ (OOAD) ผ่านเว็บไซต์แบบทดสอบออนไลน์',
  category: ONLINE_QUIZ_CATEGORY,
  tags: ['แบบทดสอบออนไลน์', 'OOAD'],
  cover_image_url: '/workshops/online-ooad-quiz.jpg',
  project_url: 'https://testooad.vercel.app/',
  technologies: ['OOAD'],
  is_featured: false,
  status: 'published',
  created_at: '2026-11-30T00:00:00+07:00',
  updated_at: '2026-11-30T00:00:00+07:00',
  published_at: '2026-11-30T00:00:00+07:00',
} satisfies Project;

export const UNIT6_TITLE = 'การวิเคราะห์และออกแบบโปรแกรมทางธุรกิจ';
export const UNIT6_CATEGORY = `${UNIT6_TITLE} หน่วยการเรียนรู้ที่ 6`;
const unit6Assets = '/workshops/workshop-6';
const unit6Defaults = {
  category: UNIT6_CATEGORY,
  is_featured: false,
  status: 'published',
  created_at: '2026-12-21T00:00:00+07:00',
  updated_at: '2026-12-21T00:00:00+07:00',
  published_at: '2026-12-21T00:00:00+07:00',
} as const;

export const UNIT6_PROJECTS: Project[] = [
  {
    ...unit6Defaults,
    id: 'unit6-business-program-design-pptx',
    title: `สไลด์${UNIT6_TITLE}`,
    slug: 'business-program-analysis-and-design',
    short_description: 'สไลด์การวิเคราะห์และออกแบบโปรแกรมทางธุรกิจ จำนวน 22 สไลด์',
    description: 'ศึกษาหลักการพัฒนาระบบเชิงวัตถุและการประยุกต์ใช้กับระบบงานทางธุรกิจ พร้อมไฟล์ PDF และ PowerPoint',
    tags: ['สไลด์นำเสนอ', 'PowerPoint', 'หน่วยการเรียนรู้ที่ 6'],
    cover_image_url: `${unit6Assets}/slides/slide-1.png`,
    gallery_images: Array.from({ length: 22 }, (_, i) => `${unit6Assets}/slides/slide-${i + 1}.png`),
    project_url: `${unit6Assets}/slides.pdf`,
    source_code_url: `${unit6Assets}/slides.pptx`,
    technologies: ['PowerPoint (.pptx)', 'OOAD'],
  },
  {
    ...unit6Defaults,
    id: 'unit6-business-program-design-mindmap',
    title: `Mind Map ${UNIT6_TITLE}`,
    slug: 'business-program-analysis-and-design-mind-map',
    short_description: 'แผนผังความคิดสรุปหลักการพัฒนาระบบเชิงวัตถุ',
    description: 'สรุปองค์ประกอบของคลาส แนวคิดเชิงวัตถุ และขั้นตอนการวิเคราะห์และออกแบบระบบงานทางธุรกิจ',
    tags: ['Mind Map', 'OOAD', 'หน่วยการเรียนรู้ที่ 6'],
    cover_image_url: `${unit6Assets}/mindmap.png`,
    project_url: `${unit6Assets}/mindmap.png`,
    technologies: ['Mind Map', 'OOAD'],
  },
];

const unit5Assets = '/workshops/workshop-5';
const unit5Defaults = {
  category: UNIT5_CATEGORY,
  is_featured: false,
  status: 'published',
  created_at: '2026-11-23T00:00:00+07:00',
  updated_at: '2026-11-23T00:00:00+07:00',
  published_at: '2026-11-23T00:00:00+07:00',
} as const;

export const UNIT5_PROJECTS: Project[] = [
  {
    ...unit5Defaults,
    id: 'unit5-object-modeling-pptx',
    title: 'โมเดลที่ใช้ออกแบบเชิงวัตถุ (สไลด์ UML)',
    slug: 'object-modeling-with-uml',
    short_description: 'สไลด์ประกอบการเรียนรู้เรื่องโมเดลที่ใช้ออกแบบเชิงวัตถุ จำนวน 24 สไลด์',
    description: 'สไลด์หน่วยที่ 5 ครอบคลุมส่วนขยายการสร้างแบบจำลองธุรกิจ การดำเนินการออกแบบ และการใช้เครื่องมือสร้างแบบจำลอง พร้อมไฟล์ PDF และ PowerPoint',
    tags: ['สไลด์นำเสนอ', 'UML', 'PowerPoint', 'หน่วยการเรียนรู้ที่ 5'],
    cover_image_url: `${unit5Assets}/slides/slide-1.png`,
    gallery_images: Array.from({ length: 24 }, (_, index) => `${unit5Assets}/slides/slide-${index + 1}.png`),
    project_url: `${unit5Assets}/Object_Modeling_with_UML.pdf`,
    source_code_url: `${unit5Assets}/Object_Modeling_with_UML.pptx`,
    technologies: ['PowerPoint (.pptx)', 'UML', 'Object Modeling'],
  },
  {
    ...unit5Defaults,
    id: 'unit5-object-modeling-mindmap',
    title: 'Mind Map โมเดลที่ใช้ออกแบบเชิงวัตถุ',
    slug: 'object-modeling-mind-map',
    short_description: 'แผนผังความคิดสรุปโมเดลเชิงวัตถุ ขั้นตอนการออกแบบ และเครื่องมือ UML',
    description: 'อินโฟกราฟิกสรุปสาระสำคัญ จุดประสงค์ และสมรรถนะของหน่วยที่ 5 พร้อมภาพรวมการออกแบบและการใช้เครื่องมือสร้างแบบจำลอง',
    tags: ['Mind Map', 'UML', 'หน่วยการเรียนรู้ที่ 5'],
    cover_image_url: `${unit5Assets}/Object Modeling Mind Map Infographic.png`,
    project_url: `${unit5Assets}/Object Modeling Mind Map Infographic.png`,
    technologies: ['Mind Map', 'UML', 'Infographic'],
  },
  {
    ...unit5Defaults,
    id: 'unit5-object-modeling-quiz',
    title: 'คำตอบแบบทดสอบหลังเรียน หน่วยการเรียนรู้ที่ 5',
    slug: 'object-modeling-post-test',
    short_description: 'อินโฟกราฟิกคำตอบที่เลือกสำหรับแบบทดสอบหลังเรียน 8 ข้อ',
    description: 'รวบรวมคำตอบที่เลือกในแบบทดสอบหลังเรียนหน่วยที่ 5 ครอบคลุมแผนภาพสถานะ แผนภาพกิจกรรม OCL และการทดสอบข้อกำหนด',
    tags: ['แบบทดสอบ', 'UML', 'หน่วยการเรียนรู้ที่ 5'],
    cover_image_url: `${unit5Assets}/แบบทดสอบหลังเรียน_ โมเดลเชิงวัตถุ.png`,
    project_url: `${unit5Assets}/แบบทดสอบหลังเรียน_ โมเดลเชิงวัตถุ.png`,
    technologies: ['Quiz Assessment', 'UML', 'Infographic'],
  },
  {
    ...unit5Defaults,
    id: 'unit5-object-modeling-exercise',
    title: 'แบบฝึกหัดตอบคำถาม หน่วยการเรียนรู้ที่ 5',
    slug: 'object-modeling-written-exercise',
    short_description: 'แนวคำตอบแบบฝึกหัด 5 ข้อ เรื่องแบบจำลองธุรกิจและแผนภาพที่ใช้ในการออกแบบ',
    description: 'แนวคำตอบเรื่องส่วนขยายการสร้างแบบจำลองธุรกิจ แผนภาพการโต้ตอบ แผนภาพสถานะ แบบจำลองข้อมูลเชิงสัมพันธ์ และแผนภาพลำดับ',
    tags: ['แบบฝึกหัด', 'UML', 'หน่วยการเรียนรู้ที่ 5'],
    cover_image_url: `${unit5Assets}/คำตอบหน่วย 5_ โมเดลเชิงวัตถุ.png`,
    project_url: `${unit5Assets}/คำตอบหน่วย 5_ โมเดลเชิงวัตถุ.png`,
    technologies: ['Written Exercise', 'UML', 'Infographic'],
  },
];

export const INITIAL_PROJECTS: Project[] = [
  // 1. งานแรก (สไลด์ใหญ่สุด)
  {
    id: 'unit1-sdlc-pptx',
    title: 'การพัฒนาระบบสารสนเทศและ SDLC (สไลด์ประกอบการบรรยาย)',
    slug: 'information-systems-development-sdlc-slide',
    short_description: 'สไลด์ประกอบการเรียนรู้และนำเสนอ เรื่องการพัฒนาระบบสารสนเทศและวงจรการพัฒนาระบบ (SDLC) ฉบับสมบูรณ์',
    description: `เอกสารสไลด์นำเสนอฉบับสมบูรณ์ (PowerPoint Presentation) เรื่อง "การพัฒนาระบบสารสนเทศและ SDLC"

ครอบคลุมหัวข้อสำคัญ:
- ความหมาย วัตถุประสงค์ และบทบาทของระบบสารสนเทศในองค์กร
- วงจรการพัฒนาระบบ (System Development Life Cycle - SDLC) ทั้ง 7 ขั้นตอน
- รายละเอียดหน้าที่ของนักวิเคราะห์ระบบ (SA) และทีมงานพัฒนา
- มีทั้งไฟล์สไลด์นำเสนอ (.pptx) สำหรับดาวน์โหลด และเอกสาร PDF สำหรับเปิดอ่านบนเบราว์เซอร์ได้ทันที`,
    category: 'การพัฒนาระบบสารสนเทศ หน่วยการเรียนรู้ที่ 1',
    tags: ['สไลด์นำเสนอ', 'SDLC', 'PowerPoint', 'หน่วยการเรียนรู้ที่ 1'],
    cover_image_url: '/workshops/sdlc-slide-cover.png',
    gallery_images: [
      '/workshops/sdlc-slides/slide-1.png',
      '/workshops/sdlc-slides/slide-2.png',
      '/workshops/sdlc-slides/slide-3.png',
      '/workshops/sdlc-slides/slide-4.png',
      '/workshops/sdlc-slides/slide-5.png',
      '/workshops/sdlc-slides/slide-6.png',
      '/workshops/sdlc-slides/slide-7.png',
      '/workshops/sdlc-slides/slide-8.png',
      '/workshops/sdlc-slides/slide-9.png',
      '/workshops/sdlc-slides/slide-10.png',
      '/workshops/sdlc-slides/slide-11.png',
      '/workshops/sdlc-slides/slide-12.png',
      '/workshops/sdlc-slides/slide-13.png',
      '/workshops/sdlc-slides/slide-14.png',
      '/workshops/sdlc-slides/slide-15.png',
      '/workshops/sdlc-slides/slide-16.png',
      '/workshops/sdlc-slides/slide-17.png'
    ],
    project_url: '/workshops/การพัฒนาระบบสารสนเทศและ_SDLC.pdf',
    source_code_url: '/workshops/การพัฒนาระบบสารสนเทศและ_SDLC.pptx',
    technologies: ['PowerPoint (.pptx)', 'Interactive Slides', 'System Analysis', 'SDLC'],
    is_featured: true,
    status: 'published',
    created_at: new Date('2026-10-26T13:00:00').toISOString(),
    updated_at: new Date('2026-10-26T13:00:00').toISOString(),
    published_at: new Date('2026-10-26T13:00:00').toISOString()
  },
  // 2. งานสอง
  {
    id: 'unit1-infographic-sdlc',
    title: 'อินโฟกราฟิกการพัฒนาระบบสารสนเทศ SDLC',
    slug: 'infographic-information-systems-sdlc',
    short_description: 'ภาพรวมขั้นตอนและลำดับการทำงานของวงจรการพัฒนาระบบสารสนเทศ (SDLC) ในรูปแบบ Infographic อ่านเข้าใจง่าย',
    description: `สื่ออินโฟกราฟิกสรุปขั้นตอนการพัฒนาระบบสารสนเทศ (SDLC):
- สรุปกระบวนการ 7 ขั้นตอนของ SDLC อย่างเป็นลำดับขั้นตอน
- การแสดง Flow การส่งมอบงานระหว่างนักวิเคราะห์ระบบและนักพัฒนาระบบ
- เหมาะสำหรับการทบทวนและทำความเข้าใจภาพรวมของระบบสารสนเทศแบบสรุปใจความสำคัญ`,
    category: 'การพัฒนาระบบสารสนเทศ หน่วยการเรียนรู้ที่ 1',
    tags: ['Infographic', 'SDLC', 'สื่อการสอน', 'หน่วยการเรียนรู้ที่ 1'],
    cover_image_url: '/workshops/อินโฟกราฟิกการพัฒนาระบบสารสนเทศ SDLC.png',
    project_url: '/workshops/อินโฟกราฟิกการพัฒนาระบบสารสนเทศ SDLC.png',
    technologies: ['Visual Design', 'Information Design', 'SDLC Flowchart'],
    is_featured: false,
    status: 'published',
    created_at: new Date('2026-10-26T12:00:00').toISOString(),
    updated_at: new Date('2026-10-26T12:00:00').toISOString(),
    published_at: new Date('2026-10-26T12:00:00').toISOString()
  },
  // 3. งานสาม
  {
    id: 'unit1-worksheet',
    title: 'แผ่นงานพัฒนาระบบสารสนเทศ',
    slug: 'worksheet-information-systems-development',
    short_description: 'ใบงานและแบบฝึกปฏิบัติการวิเคราะห์ความต้องการและการวางแผนพัฒนาระบบสารสนเทศ',
    description: `แผ่นงานฝึกปฏิบัติ (Worksheet) สำหรับนักศึกษา:
- กิจกรรมการวิเคราะห์โจทย์ปัญหาและความต้องการของผู้ใช้งาน (Requirement Analysis)
- แผ่นงานระบุขั้นตอนและกิจกรรมในแต่ละเฟสของ SDLC
- ส่งเสริมการคิดวิเคราะห์เชิงระบบและการทำงานจริงอย่างเป็นขั้นตอน`,
    category: 'การพัฒนาระบบสารสนเทศ หน่วยการเรียนรู้ที่ 1',
    tags: ['แผ่นงาน', 'ใบงาน', 'ฝึกปฏิบัติ', 'หน่วยการเรียนรู้ที่ 1'],
    cover_image_url: '/workshops/แผ่นงานพัฒนาระบบสารสนเทศ.png',
    project_url: '/workshops/แผ่นงานพัฒนาระบบสารสนเทศ.png',
    technologies: ['Worksheet', 'Practical Activity', 'System Analysis'],
    is_featured: false,
    status: 'published',
    created_at: new Date('2026-10-26T11:00:00').toISOString(),
    updated_at: new Date('2026-10-26T11:00:00').toISOString(),
    published_at: new Date('2026-10-26T11:00:00').toISOString()
  },
  // 4. งานสี่
  {
    id: 'unit1-quiz-pastel',
    title: 'แบบทดสอบระบบสารสนเทศโทนพาสเทล',
    slug: 'quiz-information-systems-pastel',
    short_description: 'แบบประเมินและทดสอบความรู้ความเข้าใจเกี่ยวกับการพัฒนาระบบสารสนเทศ ดีไซน์โทนพาสเทลสบายตา',
    description: `แบบทดสอบวัดผลการเรียนรู้ หน่วยการเรียนรู้ที่ 1 การพัฒนาระบบสารสนเทศ:
- แบบทดสอบวัดความเข้าใจเรื่องความหมายและองค์ประกอบของสารสนเทศ
- คำถามทบทวนขั้นตอนและบทบาทหน้าที่ในกระบวนการ SDLC
- ออกแบบสื่อการประเมินผลในโทนสีพาสเทลสวยงาม สะอาดตา อ่านง่าย`,
    category: 'การพัฒนาระบบสารสนเทศ หน่วยการเรียนรู้ที่ 1',
    tags: ['แบบทดสอบ', 'ประเมินผล', 'หน่วยการเรียนรู้ที่ 1', 'Pastel Design'],
    cover_image_url: '/workshops/แบบทดสอบระบบสารสนเทศโทนพาสเทล.png',
    project_url: '/workshops/แบบทดสอบระบบสารสนเทศโทนพาสเทล.png',
    technologies: ['Quiz Assessment', 'Graphic Design', 'Pastel Palette'],
    is_featured: false,
    status: 'published',
    created_at: new Date('2026-10-26T10:00:00').toISOString(),
    updated_at: new Date('2026-11-02T09:14:15').toISOString(),
    published_at: new Date('2026-10-26T10:00:00').toISOString()
  },
  // --- หน่วยการเรียนรู้ที่ 2: หลักการและแนวคิดเชิงวัตถุ (Object Oriented Concept) ---
  // 5. งานห้า (สไลด์หลักสูตร หน่วยที่ 2)
  {
    id: 'unit2-oop-pptx',
    title: 'หลักการและแนวคิดเชิงวัตถุ (สไลด์ประกอบการบรรยาย)',
    slug: 'object-oriented-concept-oop-slide',
    short_description: 'สไลด์ประกอบการเรียนรู้และนำเสนอ เรื่องหลักการและแนวคิดเชิงวัตถุ (Object Oriented Concept) ฉบับสมบูรณ์ (19 สไลด์)',
    description: `เอกสารสไลด์นำเสนอฉบับสมบูรณ์ (PowerPoint Presentation) เรื่อง "หลักการและแนวคิดเชิงวัตถุ (Object Oriented Concept)" หน่วยการเรียนรู้ที่ 2 สำหรับระดับประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.)

ครอบคลุมหัวข้อสำคัญ:
- ความหมายและองค์ประกอบของวัตถุ (Object, Attribute, Behavior, State, Identity)
- แนวคิดและความสัมพันธ์ของวัตถุ (Object Modeling, Domain, Interactions, Activities)
- ความสัมพันธ์ระหว่าง Class และ Object (Template / Blueprint vs Instance)
- แกนหลักสำคัญของ OOP: Inheritance, Polymorphism, Abstraction, Encapsulation
- สไลด์นำเสนอแบบ Interactive (19 สไลด์) พร้อมไฟล์เอกสาร PDF และ PowerPoint (.pptx) สำหรับดาวน์โหลด`,
    category: 'หลักการและแนวคิดเชิงวัตถุ หน่วยการเรียนรู้ที่ 2',
    tags: ['สไลด์นำเสนอ', 'OOP', 'Object Oriented', 'PowerPoint', 'หน่วยการเรียนรู้ที่ 2'],
    cover_image_url: '/workshops/oop-slide-cover.png',
    gallery_images: [
      '/workshops/oop-slides/slide-1.png',
      '/workshops/oop-slides/slide-2.png',
      '/workshops/oop-slides/slide-3.png',
      '/workshops/oop-slides/slide-4.png',
      '/workshops/oop-slides/slide-5.png',
      '/workshops/oop-slides/slide-6.png',
      '/workshops/oop-slides/slide-7.png',
      '/workshops/oop-slides/slide-8.png',
      '/workshops/oop-slides/slide-9.png',
      '/workshops/oop-slides/slide-10.png',
      '/workshops/oop-slides/slide-11.png',
      '/workshops/oop-slides/slide-12.png',
      '/workshops/oop-slides/slide-13.png',
      '/workshops/oop-slides/slide-14.png',
      '/workshops/oop-slides/slide-15.png',
      '/workshops/oop-slides/slide-16.png',
      '/workshops/oop-slides/slide-17.png',
      '/workshops/oop-slides/slide-18.png',
      '/workshops/oop-slides/slide-19.png'
    ],
    project_url: '/workshops/วิเคราะห์และออกแบบระบบฯ.pdf',
    source_code_url: '/workshops/วิเคราะห์และออกแบบระบบฯ.pptx',
    technologies: ['PowerPoint (.pptx)', 'Interactive Slides', 'OOP Concept', 'System Analysis'],
    is_featured: true,
    status: 'published',
    created_at: new Date('2026-11-02T08:45:00').toISOString(),
    updated_at: new Date('2026-11-02T08:45:00').toISOString(),
    published_at: new Date('2026-11-02T08:45:00').toISOString()
  },
  // 6. งานหก (Mind Map)
  {
    id: 'unit2-mindmap-oop',
    title: 'แผนผังความคิดหลักการและแนวคิดเชิงวัตถุ (Mind Map OOP)',
    slug: 'mindmap-object-oriented-concept',
    short_description: 'แผนผังความคิด (Mind Map) สรุปภาพรวมหลักการและแนวคิดเชิงวัตถุ และแกนสำคัญ 6 ประการของ OOP',
    description: `สื่อแผนผังความคิด (Mind Map) สรุปใจความสำคัญของหลักการและแนวคิดเชิงวัตถุ (Object Oriented Concept):
- สรุป 7 หัวข้อย่อย: 1) Object และองค์ประกอบ 2) แนวคิดและความสัมพันธ์ 3) Objects & Classes 4) Inheritance & Method Overriding 5) Polymorphism & Upcasting 6) Abstract Class & Abstraction 7) Encapsulation
- สรุป 6 แกนสำคัญของ OOP เพื่อให้เห็นภาพรวมและเข้าใจความเชื่อมโยงของระบบอย่างรวดเร็ว
- เหมาะสำหรับทบทวนบทเรียนและทำความเข้าใจโครงสร้างเชิงวัตถุแบบครบวงจร`,
    category: 'หลักการและแนวคิดเชิงวัตถุ หน่วยการเรียนรู้ที่ 2',
    tags: ['Mind Map', 'OOP', 'แผนผังความคิด', 'หน่วยการเรียนรู้ที่ 2'],
    cover_image_url: '/workshops/Object-Oriented Concept Mind Map.png',
    project_url: '/workshops/Object-Oriented Concept Mind Map.png',
    technologies: ['Mind Map', 'OOP Concepts', 'Visual Learning', 'Infographic'],
    is_featured: false,
    status: 'published',
    created_at: new Date('2026-11-02T08:47:00').toISOString(),
    updated_at: new Date('2026-11-02T09:32:04').toISOString(),
    published_at: new Date('2026-11-02T08:47:00').toISOString()
  },
  // 7. งานเจ็ด (แบบฝึกหัด)
  {
    id: 'unit2-worksheet-oop',
    title: 'แบบฝึกหัด หน่วยการเรียนรู้ที่ 2 หลักการและแนวคิดเชิงวัตถุ',
    slug: 'worksheet-object-oriented-concept',
    short_description: 'แบบฝึกหัดทบทวนความรู้ การยกตัวอย่าง Object, Attribute, Activity, Behavior และการบำรุงรักษาซอฟต์แวร์',
    description: `แบบฝึกหัด (Worksheet) หน่วยการเรียนรู้ที่ 2 เรื่องหลักการและแนวคิดเชิงวัตถุ:
- กิจกรรมตอนที่ 1 จงตอบคำถามพอสังเขป
- ฝึกการวิเคราะห์และยกตัวอย่าง Object ในโลกความเป็นจริง เช่น คุณสมบัติ (Attribute) และพฤติกรรม (Behavior)
- การระบุกิจกรรม (Activity) และการทำงานร่วมกันของวัตถุ
- ความรู้พื้นฐานเกี่ยวกับการบำรุงรักษาซอฟต์แวร์ 4 ประเภท (Corrective, Adaptive, Perfective, Preventive Maintenance)`,
    category: 'หลักการและแนวคิดเชิงวัตถุ หน่วยการเรียนรู้ที่ 2',
    tags: ['แบบฝึกหัด', 'Worksheet', 'OOP', 'หน่วยการเรียนรู้ที่ 2'],
    cover_image_url: '/workshops/Object-Oriented Concepts Worksheet.png',
    project_url: '/workshops/Object-Oriented Concepts Worksheet.png',
    technologies: ['Worksheet', 'Practical Exercise', 'System Design'],
    is_featured: false,
    status: 'published',
    created_at: new Date('2026-11-02T08:59:00').toISOString(),
    updated_at: new Date('2026-11-02T08:59:00').toISOString(),
    published_at: new Date('2026-11-02T08:59:00').toISOString()
  },
  // 8. งานแปด (แบบทดสอบหลังเรียนพร้อมเฉลย)
  {
    id: 'unit2-quiz-answer-key',
    title: 'แบบทดสอบหลังเรียนพร้อมเฉลย หน่วยการเรียนรู้ที่ 2',
    slug: 'quiz-answer-key-object-oriented-concept',
    short_description: 'แบบทดสอบวัดผลการเรียนรู้หลังเรียน 10 ข้อ พร้อมเฉลยและคำอธิบายเหตุผลอย่างละเอียด',
    description: `แบบทดสอบวัดผลการเรียนรู้ หน่วยการเรียนรู้ที่ 2 หลักการและแนวคิดเชิงวัตถุ (Object Oriented Concept):
- ข้อสอบปรนัยแบบ 4 ตัวเลือก จำนวน 10 ข้อ
- พร้อมเฉลยคำตอบที่ถูกต้องและคำอธิบายเหตุผลประกอบอย่างละเอียดทุกข้อ
- ครอบคลุมหัวข้อสำคัญ: นิยาม Object, การมองเชิงวัตถุ, การสร้างแบบจำลอง (Modeling), Domain, ความสัมพันธ์และปฏิสัมพันธ์, องค์ประกอบของ OOP, คุณลักษณะ 3 ประการของ Object, ความหมายของ Polymorphism และ Encapsulation`,
    category: 'หลักการและแนวคิดเชิงวัตถุ หน่วยการเรียนรู้ที่ 2',
    tags: ['แบบทดสอบ', 'เฉลยแบบทดสอบ', 'ประเมินผล', 'หน่วยการเรียนรู้ที่ 2'],
    cover_image_url: '/workshops/Thai OOP Answer Key Infographic.png',
    project_url: '/workshops/Thai OOP Answer Key Infographic.png',
    technologies: ['Quiz Assessment', 'Answer Key', 'Infographic Design'],
    is_featured: false,
    status: 'published',
    created_at: new Date('2026-11-02T09:02:00').toISOString(),
    updated_at: new Date('2026-11-02T09:02:00').toISOString(),
    published_at: new Date('2026-11-02T09:02:00').toISOString()
  },
  // --- หน่วยการเรียนรู้ที่ 3: หลักการออกแบบ ---
  // 9. สไลด์ UML
  {
    id: 'unit3-uml-pptx',
    title: 'หลักการออกแบบ UML (สไลด์ประกอบการบรรยาย)',
    slug: 'uml-design-principles-slide',
    short_description: 'สไลด์ประกอบการเรียนรู้เรื่องหลักการออกแบบระบบด้วย Unified Modeling Language (UML)',
    description: `เอกสารสไลด์นำเสนอเรื่อง "หลักการออกแบบ UML" หน่วยการเรียนรู้ที่ 3

ครอบคลุมหัวข้อสำคัญ:
- ความหมายและประโยชน์ของ Unified Modeling Language (UML)
- องค์ประกอบ Things, Relationships และ Diagrams
- ประเภทของไดอะแกรมที่ใช้วิเคราะห์และออกแบบระบบ
- มีทั้งไฟล์ PDF สำหรับเปิดอ่านและ PowerPoint (.pptx) สำหรับดาวน์โหลด`,
    category: 'หลักการออกแบบ หน่วยการเรียนรู้ที่ 3',
    tags: ['สไลด์นำเสนอ', 'UML', 'PowerPoint', 'หลักการออกแบบ', 'หน่วยการเรียนรู้ที่ 3'],
    cover_image_url: '/workshops/uml-slides/slide-1.png',
    gallery_images: [
      '/workshops/uml-slides/slide-1.png',
      '/workshops/uml-slides/slide-2.png',
      '/workshops/uml-slides/slide-3.png',
      '/workshops/uml-slides/slide-4.png',
      '/workshops/uml-slides/slide-5.png',
      '/workshops/uml-slides/slide-6.png',
      '/workshops/uml-slides/slide-7.png',
      '/workshops/uml-slides/slide-8.png',
      '/workshops/uml-slides/slide-9.png',
      '/workshops/uml-slides/slide-10.png',
      '/workshops/uml-slides/slide-11.png',
      '/workshops/uml-slides/slide-12.png',
      '/workshops/uml-slides/slide-13.png',
      '/workshops/uml-slides/slide-14.png',
      '/workshops/uml-slides/slide-15.png',
      '/workshops/uml-slides/slide-16.png',
      '/workshops/uml-slides/slide-17.png',
      '/workshops/uml-slides/slide-18.png',
      '/workshops/uml-slides/slide-19.png',
      '/workshops/uml-slides/slide-20.png',
      '/workshops/uml-slides/slide-21.png',
      '/workshops/uml-slides/slide-22.png',
      '/workshops/uml-slides/slide-23.png',
      '/workshops/uml-slides/slide-24.png',
      '/workshops/uml-slides/slide-25.png',
      '/workshops/uml-slides/slide-26.png',
      '/workshops/uml-slides/slide-27.png',
      '/workshops/uml-slides/slide-28.png'
    ],
    project_url: '/workshops/UML_Architecture_Blueprint.pdf',
    source_code_url: '/workshops/UML_Architecture_Blueprint.pptx',
    technologies: ['PowerPoint (.pptx)', 'UML', 'System Design', 'Software Modeling'],
    is_featured: true,
    status: 'published',
    created_at: new Date('2026-11-16T10:00:00').toISOString(),
    updated_at: new Date('2026-11-16T10:00:00').toISOString(),
    published_at: new Date('2026-11-16T10:00:00').toISOString()
  },
  // 10. Mind Map UML
  {
    id: 'unit3-uml-mindmap',
    title: 'แผนผังความคิดภาษา UML (Mind Map)',
    slug: 'uml-mind-map-thai',
    short_description: 'แผนผังความคิดสรุปความหมาย องค์ประกอบ ประเภทไดอะแกรม และข้อดีของ UML',
    description: `สื่อแผนผังความคิด (Mind Map) สรุปภาษา UML อย่างกระชับ:
- ความหมายและบทบาทของ UML ในการสร้างแบบจำลองเชิงวัตถุ
- องค์ประกอบหลัก Things, Relationships และ Diagrams
- ไดอะแกรม 9 ประเภท เช่น Use Case, Sequence, Class, Activity และ Deployment Diagram
- ข้อดีของ UML ต่อการสื่อสาร การวิเคราะห์ และการพัฒนาระบบ`,
    category: 'หลักการออกแบบ หน่วยการเรียนรู้ที่ 3',
    tags: ['Mind Map', 'UML', 'แผนผังความคิด', 'หน่วยการเรียนรู้ที่ 3'],
    cover_image_url: '/workshops/UML Mind Map Infographic in Thai.png',
    project_url: '/workshops/UML Mind Map Infographic in Thai.png',
    technologies: ['Mind Map', 'UML', 'Visual Learning', 'Infographic'],
    is_featured: false,
    status: 'published',
    created_at: new Date('2026-11-16T09:59:00').toISOString(),
    updated_at: new Date('2026-11-16T09:59:00').toISOString(),
    published_at: new Date('2026-11-16T09:59:00').toISOString()
  },
  // --- หน่วยการเรียนรู้ที่ 4: กระบวนการคิดวิเคราะห์และออกแบบเชิงวัตถุ ---
  // 11. สไลด์ OOAD
  {
    id: 'unit4-ooad-pptx',
    title: 'กระบวนการคิดวิเคราะห์และออกแบบเชิงวัตถุ (สไลด์ OOAD)',
    slug: 'object-oriented-analysis-and-design-slide',
    short_description: 'สไลด์ประกอบการเรียนรู้กระบวนการคิดวิเคราะห์และออกแบบเชิงวัตถุ (OOAD) จำนวน 16 สไลด์',
    description: `เอกสารสไลด์นำเสนอ หน่วยการเรียนรู้ที่ 4 เรื่องกระบวนการคิดวิเคราะห์และออกแบบเชิงวัตถุ (Object-Oriented Analysis and Design)

ครอบคลุมแนวคิด OOAD และเสาหลักสำคัญของ OOP ได้แก่ Abstraction, Encapsulation, Inheritance และ Polymorphism พร้อมไฟล์ PDF และ PowerPoint สำหรับเปิดอ่านหรือดาวน์โหลด`,
    category: 'กระบวนการคิดวิเคราะห์ และออกแบบเชิงวัตถุ หน่วยการเรียนรู้ที่ 4',
    tags: ['สไลด์นำเสนอ', 'OOAD', 'PowerPoint', 'หน่วยการเรียนรู้ที่ 4'],
    cover_image_url: '/workshops/ooad-slides/slide-1.png',
    gallery_images: [
      '/workshops/ooad-slides/slide-1.png',
      '/workshops/ooad-slides/slide-2.png',
      '/workshops/ooad-slides/slide-3.png',
      '/workshops/ooad-slides/slide-4.png',
      '/workshops/ooad-slides/slide-5.png',
      '/workshops/ooad-slides/slide-6.png',
      '/workshops/ooad-slides/slide-7.png',
      '/workshops/ooad-slides/slide-8.png',
      '/workshops/ooad-slides/slide-9.png',
      '/workshops/ooad-slides/slide-10.png',
      '/workshops/ooad-slides/slide-11.png',
      '/workshops/ooad-slides/slide-12.png',
      '/workshops/ooad-slides/slide-13.png',
      '/workshops/ooad-slides/slide-14.png',
      '/workshops/ooad-slides/slide-15.png',
      '/workshops/ooad-slides/slide-16.png'
    ],
    project_url: '/workshops/Object-Oriented_Analysis_and_Design.pdf',
    source_code_url: '/workshops/Object-Oriented_Analysis_and_Design.pptx',
    technologies: ['PowerPoint (.pptx)', 'OOAD', 'Object-Oriented Design', 'UML'],
    is_featured: true,
    status: 'published',
    created_at: new Date('2026-11-16T11:00:00').toISOString(),
    updated_at: new Date('2026-11-16T11:00:00').toISOString(),
    published_at: new Date('2026-11-16T11:00:00').toISOString()
  },
  // 12. Mind Map OOAD
  {
    id: 'unit4-ooad-mindmap',
    title: 'แผนผังความคิดกระบวนการคิดวิเคราะห์และออกแบบเชิงวัตถุ',
    slug: 'ooad-thai-mind-map',
    short_description: 'แผนผังความคิดสรุปแนวคิด OOAD องค์ประกอบสำคัญ Class Diagram, Use Case และ UML',
    description: 'สื่อ Mind Map ภาษาไทยสรุปภาพรวม OOAD ตั้งแต่ความหมาย องค์ประกอบของการออกแบบเชิงวัตถุ Abstraction, Class Diagram, Use Case Diagram และไดอะแกรม UML ที่เกี่ยวข้อง',
    category: 'กระบวนการคิดวิเคราะห์ และออกแบบเชิงวัตถุ หน่วยการเรียนรู้ที่ 4',
    tags: ['Mind Map', 'OOAD', 'แผนผังความคิด', 'หน่วยการเรียนรู้ที่ 4'],
    cover_image_url: '/workshops/OOAD Thai Infographic Mind Map.png',
    project_url: '/workshops/OOAD Thai Infographic Mind Map.png',
    technologies: ['Mind Map', 'OOAD', 'Visual Learning', 'Infographic'],
    is_featured: false,
    status: 'published',
    created_at: new Date('2026-11-16T10:59:00').toISOString(),
    updated_at: new Date('2026-11-16T10:59:00').toISOString(),
    published_at: new Date('2026-11-16T10:59:00').toISOString()
  },
  // 13. แบบทดสอบ 10 ข้อ
  {
    id: 'unit4-ooad-quiz',
    title: 'แบบทดสอบหลังเรียน OOAD พร้อมเฉลย 10 ข้อ',
    slug: 'ooad-quiz-answer-key-10-questions',
    short_description: 'แบบทดสอบปรนัย 10 ข้อ พร้อมเฉลยและเหตุผลประกอบ ครอบคลุม OOAD, Class, Object Model และ OOP',
    description: 'เฉลยแบบทดสอบหลังเรียนจำนวน 10 ข้อ พร้อมคำอธิบายเหตุผล ครอบคลุมกระบวนการ OOAD, Class, Object Model, Operation, Attributes, Inheritance, Polymorphism, Encapsulation และ Use Case Diagram',
    category: 'กระบวนการคิดวิเคราะห์ และออกแบบเชิงวัตถุ หน่วยการเรียนรู้ที่ 4',
    tags: ['แบบทดสอบ', 'เฉลยแบบทดสอบ', 'OOAD', '10 ข้อ', 'หน่วยการเรียนรู้ที่ 4'],
    cover_image_url: '/workshops/Thai OOAD Answer Key Infographic.png',
    project_url: '/workshops/Thai OOAD Answer Key Infographic.png',
    technologies: ['Quiz Assessment', 'Answer Key', 'OOAD', 'Infographic'],
    is_featured: false,
    status: 'published',
    created_at: new Date('2026-11-16T10:58:00').toISOString(),
    updated_at: new Date('2026-11-16T10:58:00').toISOString(),
    published_at: new Date('2026-11-16T10:58:00').toISOString()
  },
  // 14. แบบฝึกหัดตอบคำถาม
  {
    id: 'unit4-ooad-exercise',
    title: 'แบบฝึกหัดตอบคำถาม หน่วยการเรียนรู้ที่ 4',
    slug: 'ooad-written-exercise-infographic',
    short_description: 'แบบฝึกหัดตอบคำถามเรื่องกระบวนการ OOAD, การออกแบบเชิงวัตถุ, Class, Visibility และ Abstraction',
    description: 'แบบฝึกหัดพร้อมแนวคำตอบสำหรับทบทวนความเข้าใจกระบวนการ OOAD การออกแบบ Class การกำหนด Attributes และ Operations สัญลักษณ์ Visibility และประเภทของ Abstraction',
    category: 'กระบวนการคิดวิเคราะห์ และออกแบบเชิงวัตถุ หน่วยการเรียนรู้ที่ 4',
    tags: ['แบบฝึกหัด', 'ตอบคำถาม', 'OOAD', 'หน่วยการเรียนรู้ที่ 4'],
    cover_image_url: '/workshops/OOAD แบบฝึกหัดฉบับอินโฟกราฟิก.png',
    project_url: '/workshops/OOAD แบบฝึกหัดฉบับอินโฟกราฟิก.png',
    technologies: ['Written Exercise', 'OOAD', 'Class Design', 'Infographic'],
    is_featured: false,
    status: 'published',
    created_at: new Date('2026-11-16T10:57:00').toISOString(),
    updated_at: new Date('2026-11-16T10:57:00').toISOString(),
    published_at: new Date('2026-11-16T10:57:00').toISOString()
  },
  ...UNIT5_PROJECTS,
  ...UNIT6_PROJECTS,
  ONLINE_QUIZ_PROJECT,
];
