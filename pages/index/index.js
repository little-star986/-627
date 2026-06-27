const ebooks = [
  {
    id: 1,
    title: '小王子',
    author: '安托万·德·圣埃克苏佩里',
    category: '文学',
    description: '一部温柔又清澈的经典童话，适合睡前阅读和摘抄金句。',
    tags: ['经典', '治愈', '短篇']
  },
  {
    id: 2,
    title: '人类群星闪耀时',
    author: '斯蒂芬·茨威格',
    category: '历史',
    description: '用文学笔法记录影响历史走向的关键瞬间。',
    tags: ['历史', '传记', '文学']
  },
  {
    id: 3,
    title: '原则',
    author: '瑞·达利欧',
    category: '管理',
    description: '关于工作、决策和组织管理的方法论总结。',
    tags: ['管理', '成长', '商业']
  },
  {
    id: 4,
    title: '蛤蟆先生去看心理医生',
    author: '罗伯特·戴博德',
    category: '心理',
    description: '用故事讲心理咨询，适合轻松理解情绪和自我成长。',
    tags: ['心理', '疗愈', '成长']
  },
  {
    id: 5,
    title: '三体',
    author: '刘慈欣',
    category: '科幻',
    description: '宏大的宇宙文明想象，中文科幻代表作品。',
    tags: ['科幻', '宇宙', '长篇']
  },
  {
    id: 6,
    title: '月亮与六便士',
    author: '毛姆',
    category: '文学',
    description: '关于理想、选择和人生代价的经典小说。',
    tags: ['文学', '经典', '人生']
  },
  {
    id: 7,
    title: '被讨厌的勇气',
    author: '岸见一郎 / 古贺史健',
    category: '心理',
    description: '以对话形式讲阿德勒心理学，适合自我关系整理。',
    tags: ['心理', '自我', '沟通']
  },
  {
    id: 8,
    title: '纳瓦尔宝典',
    author: '埃里克·乔根森',
    category: '商业',
    description: '关于财富、判断力和长期主义的思考合集。',
    tags: ['商业', '认知', '财富']
  }
]

function normalize(value) {
  return String(value || '').trim().toLowerCase()
}

function getShortName(title) {
  const chars = String(title).replace(/[《》\s]/g, '').slice(0, 2)
  return chars || '书'
}

Page({
  data: {
    keyword: '',
    hasSearched: false,
    results: [],
    hotKeywords: ['小王子', '心理', '科幻', '管理', '文学']
  },

  onLoad() {
    const prepared = ebooks.map((book) => ({
      ...book,
      shortName: getShortName(book.title)
    }))

    this.ebooks = prepared
  },

  onKeywordInput(event) {
    this.setData({
      keyword: event.detail.value
    })
  },

  onSearch() {
    const keyword = normalize(this.data.keyword)

    if (!keyword) {
      this.setData({
        hasSearched: true,
        results: []
      })
      return
    }

    const results = this.ebooks.filter((book) => {
      const fields = [
        book.title,
        book.author,
        book.category,
        book.description,
        book.tags.join(' ')
      ]

      return normalize(fields.join(' ')).includes(keyword)
    })

    this.setData({
      hasSearched: true,
      results
    })
  },

  onClear() {
    this.setData({
      keyword: '',
      hasSearched: false,
      results: []
    })
  },

  onHotKeywordTap(event) {
    const keyword = event.currentTarget.dataset.keyword
    this.setData({ keyword }, () => {
      this.onSearch()
    })
  }
})
