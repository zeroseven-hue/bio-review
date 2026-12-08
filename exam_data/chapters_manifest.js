// ==========================================
// 大廳七：寒暑輔複習（九年級複習專區）章節目錄
// 涵蓋：上冊 CH1～CH5 ／ 下冊 CH1～CH4 ／ 跨科主題
// ==========================================
window.CHAPTER_DATA_REGISTRY = window.CHAPTER_DATA_REGISTRY || {};

window.CHAPTER_MANIFEST = {
  defaultChapterId: "up_ch1",
  groups: [
    {
      id: "up",
      label: "📗 上冊（CH1～CH5）",
      shortLabel: "上冊",
      chapters: [
        {
          id: "up_ch1",
          code: "CH1",
          shortTitle: "CH1 科學方法與生命特性",
          fullTitle: "上冊 CH1 科學方法與生命特性",
          status: "ready",
          script: "exam_data/ch1_data.js",
          json: "exam_data/ch1_data.json"
        },
        {
          id: "up_ch2",
          code: "CH2",
          shortTitle: "CH2 養分",
          fullTitle: "上冊 CH2 養分",
          status: "upcoming",
          script: "exam_data/up_ch2_data.js",
          json: "exam_data/up_ch2_data.json"
        },
        {
          id: "up_ch3",
          code: "CH3",
          shortTitle: "CH3 生物運輸構造",
          fullTitle: "上冊 CH3 生物運輸構造",
          status: "upcoming",
          script: "exam_data/up_ch3_data.js",
          json: "exam_data/up_ch3_data.json"
        },
        {
          id: "up_ch4",
          code: "CH4",
          shortTitle: "CH4 生物體感應",
          fullTitle: "上冊 CH4 生物體感應",
          status: "upcoming",
          script: "exam_data/up_ch4_data.js",
          json: "exam_data/up_ch4_data.json"
        },
        {
          id: "up_ch5",
          code: "CH5",
          shortTitle: "CH5 生物體的恆定",
          fullTitle: "上冊 CH5 生物體的恆定",
          status: "upcoming",
          script: "exam_data/up_ch5_data.js",
          json: "exam_data/up_ch5_data.json"
        }
      ]
    },
    {
      id: "down",
      label: "📘 下冊（CH1～CH4）",
      shortLabel: "下冊",
      chapters: [
        {
          id: "down_ch1",
          code: "CH1",
          shortTitle: "CH1 生殖",
          fullTitle: "下冊 CH1 生殖",
          status: "upcoming",
          script: "exam_data/down_ch1_data.js",
          json: "exam_data/down_ch1_data.json"
        },
        {
          id: "down_ch2",
          code: "CH2",
          shortTitle: "CH2 遺傳",
          fullTitle: "下冊 CH2 遺傳",
          status: "upcoming",
          script: "exam_data/down_ch2_data.js",
          json: "exam_data/down_ch2_data.json"
        },
        {
          id: "down_ch3",
          code: "CH3",
          shortTitle: "CH3 生物命名與分類",
          fullTitle: "下冊 CH3 生物命名與分類",
          status: "upcoming",
          script: "exam_data/down_ch3_data.js",
          json: "exam_data/down_ch3_data.json"
        },
        {
          id: "down_ch4",
          code: "CH4",
          shortTitle: "CH4 生物與環境",
          fullTitle: "下冊 CH4 生物與環境",
          status: "upcoming",
          script: "exam_data/down_ch4_data.js",
          json: "exam_data/down_ch4_data.json"
        }
      ]
    },
    {
      id: "cross",
      label: "🔗 跨科",
      shortLabel: "跨科",
      chapters: [
        {
          id: "cross_1",
          code: "跨科",
          shortTitle: "跨科主題 重點整理與歷屆演練",
          fullTitle: "跨科主題 重點整理與歷屆演練",
          status: "upcoming",
          script: "exam_data/cross_1_data.js",
          json: "exam_data/cross_1_data.json"
        }
      ]
    }
  ]
};
