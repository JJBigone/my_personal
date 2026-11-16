import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import test from 'node:test';

import { INITIAL_PROJECTS } from '../src/data/initialProjects.ts';

const workspaceRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const unit4Label = 'กระบวนการคิดวิเคราะห์ และออกแบบเชิงวัตถุ หน่วยการเรียนรู้ที่ 4';

test('หน่วยที่ 4 เรียงสไลด์ mind map แบบทดสอบ และแบบฝึกหัดตามลำดับ', () => {
  const projects = INITIAL_PROJECTS.filter((project) => project.category === unit4Label);

  assert.deepEqual(
    projects.map((project) => project.id),
    ['unit4-ooad-pptx', 'unit4-ooad-mindmap', 'unit4-ooad-quiz', 'unit4-ooad-exercise'],
  );

  for (const project of projects) {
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

test('สไลด์ OOAD หน่วยที่ 4 เลื่อนดูได้ครบ 16 หน้าและใช้หน้าแรกเป็นภาพปก', () => {
  const slideProject = INITIAL_PROJECTS.find((project) => project.id === 'unit4-ooad-pptx');

  assert.ok(slideProject);
  assert.equal(slideProject.gallery_images?.length, 16);
  assert.equal(slideProject.gallery_images?.[0], '/workshops/ooad-slides/slide-1.png');
  assert.equal(slideProject.gallery_images?.[15], '/workshops/ooad-slides/slide-16.png');
  assert.equal(slideProject.cover_image_url, slideProject.gallery_images?.[0]);

  for (const imageUrl of slideProject.gallery_images ?? []) {
    assert.equal(
      existsSync(path.join(workspaceRoot, 'public', imageUrl.replace(/^\//, ''))),
      true,
      `Missing rendered slide: ${imageUrl}`,
    );
  }
});
