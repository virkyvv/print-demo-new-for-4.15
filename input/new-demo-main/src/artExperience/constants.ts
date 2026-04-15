import { ART_ASSETS } from './assets';
import { ArtBook } from './types';

export const ART_BOOKS: ArtBook[] = [
  {
    id: 'impressionism',
    title: '印象派',
    coverUrl: ART_ASSETS.BOOK_COVER_IMPRESSIONISM,
    puzzles: [
      {
        id: 'mona_lisa',
        name: '蒙娜丽莎',
        paintingUrl: ART_ASSETS.PAINTINGS.MONA_LISA,
        description: '寻找画作中隐藏的微笑碎片。',
        story: '达芬奇的杰作，其神秘的微笑几个世纪以来一直让世人着迷。',
        type: 'HIDDEN_OBJECT',
      },
      {
        id: 'starry_night',
        name: '星月夜',
        paintingUrl: ART_ASSETS.PAINTINGS.STARRY_NIGHT,
        description: '沿梵高的笔触轨迹绘制，重现星夜的漩涡与流动。',
        story: '梵高在圣雷米疗养院期间创作的作品，以强烈的笔触展现了他内心的情感风暴。',
        type: 'BRUSH_TRACE',
      },
    ],
  },
  {
    id: 'deconstructivism',
    title: '解构主义',
    coverUrl: ART_ASSETS.BOOK_COVER_DECONSTRUCTIVISM,
    puzzles: [
      {
        id: 'composition_viii',
        name: '构成八号',
        paintingUrl: ART_ASSETS.PAINTINGS.COMPOSITION_VIII,
        description: '旋转几何碎片，调整层级关系，重构抽象艺术的秩序。',
        story: '康定斯基的代表作，通过几何元素的旋转、叠加和层级调整探索纯粹精神表达。',
        type: 'GEOMETRY_LAYER',
      },
      {
        id: 'the_scream',
        name: '呐喊',
        paintingUrl: ART_ASSETS.PAINTINGS.THE_SCREAM,
        description: '平息画中人的焦虑。',
        story: '爱德华·蒙克的传世之作，象征着现代人类在自然面前的极度焦虑。',
        type: 'HIDDEN_OBJECT',
      },
    ],
  },
  {
    id: 'classical_art',
    title: '古典艺术',
    coverUrl: ART_ASSETS.BOOK_COVER_IMPRESSIONISM,
    puzzles: [
      {
        id: 'memory_eternal',
        name: '记忆的永恒',
        paintingUrl: ART_ASSETS.PAINTINGS.MEMORY_ETERNAL,
        description: '操控软化钟表的形态，调整时间流速至永恒状态。',
        story: '达利 1931 年的超现实主义杰作，软化钟表象征着心理时间的相对性。',
        type: 'CLOCK_DEFORM',
      },
      {
        id: 'guernica',
        name: '格尔尼卡',
        paintingUrl: ART_ASSETS.PAINTINGS.GUERNICA,
        description: '按照历史叙事的正确顺序，还原这场战争的悲剧场景。',
        story: '毕加索以立体主义手法控诉战争暴行的反战巨作。',
        type: 'NARRATIVE_ORDER',
      },
      {
        id: 'night_watch',
        name: '夜巡',
        paintingUrl: ART_ASSETS.PAINTINGS.NIGHT_WATCH,
        description: '按照正确的顺序点亮光源，揭示戏剧性明暗对比。',
        story: '伦勃朗通过革命性的明暗对比法，将群像转变为充满戏剧性的夜景杰作。',
        type: 'LIGHT_SEQUENCE',
      },
      {
        id: 'sunday_afternoon',
        name: '大碗岛的星期天下午',
        paintingUrl: ART_ASSETS.PAINTINGS.SUNDAY_AFTERNOON,
        description: '调整各区域的色点密度，还原点彩派的艺术魔力。',
        story: '修拉通过精确计算的色点并置，创造出前所未有的光影效果和色彩张力。',
        type: 'DOT_DENSITY',
      },
    ],
  },
];