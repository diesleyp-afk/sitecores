import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveStructureVideo } from './video';

test('resolveStructureVideo returns empty when videoUrl is blank', () => {
  assert.deepEqual(resolveStructureVideo(''), { kind: 'empty' });
  assert.deepEqual(resolveStructureVideo('   '), { kind: 'empty' });
});

test('resolveStructureVideo normalizes YouTube watch, short, and embed links to privacy-enhanced embeds', () => {
  assert.deepEqual(
    resolveStructureVideo('https://www.youtube.com/watch?v=dQw4w9WgXcQ'),
    {
      kind: 'youtube',
      embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    },
  );
  assert.deepEqual(resolveStructureVideo('https://youtu.be/dQw4w9WgXcQ'), {
    kind: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
  });
  assert.deepEqual(
    resolveStructureVideo('https://www.youtube.com/embed/dQw4w9WgXcQ'),
    {
      kind: 'youtube',
      embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    },
  );
});

test('resolveStructureVideo handles local and remote direct MP4 links', () => {
  assert.deepEqual(resolveStructureVideo('./videos/tour-clinica-cores.mp4'), {
    kind: 'direct',
    src: './videos/tour-clinica-cores.mp4',
  });
  assert.deepEqual(
    resolveStructureVideo('https://cdn.example.com/tour-clinica.mp4'),
    {
      kind: 'direct',
      src: 'https://cdn.example.com/tour-clinica.mp4',
    },
  );
});

test('resolveStructureVideo blocks unsafe URL schemes', () => {
  assert.deepEqual(resolveStructureVideo('javascript:alert(1)'), { kind: 'empty' });
  assert.deepEqual(resolveStructureVideo('data:text/html,<script>alert(1)</script>'), {
    kind: 'empty',
  });
});
