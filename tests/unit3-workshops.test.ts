import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import test from 'node:test';

import { INITIAL_PROJECTS } from '../src/data/initialProjects.ts';

const workspaceRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const unit3Label = 'หลักการออกแบบ หน่วยการเรียนรู้ที่ 3';

test('หน่วยการเรียนรู้ที่ 3 เรียงสไลด์ก่อน mind map และลิงก์ไฟล์แนบครบ', () => {
  const unit3Projects = INITIAL_PROJECTS.filter((project) => project.category === unit3Label);

  assert.equal(unit3Projects.length, 2);
  assert.equal(unit3Projects[0].id, 'unit3-uml-pptx');
  assert.equal(unit3Projects[1].id, 'unit3-uml-mindmap');
  assert.equal(unit3Projects[0].project_url, '/workshops/UML_Architecture_Blueprint.pdf');
  assert.equal(unit3Projects[0].source_code_url, '/workshops/UML_Architecture_Blueprint.pptx');
  assert.equal(unit3Projects[1].project_url, '/workshops/UML Mind Map Infographic in Thai.png');

  for (const project of unit3Projects) {
    const assetUrls = [project.cover_image_url, project.project_url, project.source_code_url].filter(Boolean);
    for (const assetUrl of assetUrls) {
      assert.equal(
        existsSync(path.join(workspaceRoot, 'public', assetUrl!.replace(/^\//, ''))),
        true,
        `Missing public asset: ${assetUrl}`,
      );
    }
  }
});

test('สไลด์ UML หน่วยที่ 3 เลื่อนดูได้ครบ 28 หน้า', () => {
  const slideProject = INITIAL_PROJECTS.find((project) => project.id === 'unit3-uml-pptx');

  assert.ok(slideProject);
  assert.equal(slideProject.gallery_images?.length, 28);
  assert.equal(slideProject.gallery_images?.[0], '/workshops/uml-slides/slide-1.png');
  assert.equal(slideProject.gallery_images?.[27], '/workshops/uml-slides/slide-28.png');

  for (const imageUrl of slideProject.gallery_images ?? []) {
    assert.equal(
      existsSync(path.join(workspaceRoot, 'public', imageUrl.replace(/^\//, ''))),
      true,
      `Missing rendered slide: ${imageUrl}`,
    );
  }
});

test('การ์ดสไลด์ UML ใช้ภาพปกความละเอียดสูงจากสไลด์หน้าแรก', () => {
  const slideProject = INITIAL_PROJECTS.find((project) => project.id === 'unit3-uml-pptx');

  assert.ok(slideProject);
  assert.equal(slideProject.cover_image_url, slideProject.gallery_images?.[0]);
});
