import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useProductsStore = defineStore('products', () => {
  const products = ref([
    {
      id: 1,
      name: '时尚休闲T恤',
      price: 99,
      originalPrice: 159,
      sales: 2341,
      stock: 100,
      description: '高品质纯棉面料，舒适透气，时尚百搭，适合各种场合穿着',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20casual%20t-shirt%20white%20cotton%20front%20view&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20casual%20t-shirt%20white%20cotton%20back%20view&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20casual%20t-shirt%20white%20cotton%20side%20view&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20casual%20t-shirt%20white%20cotton%20detail%20view&image_size=square_hd'
      ],
      specs: ['M', 'L', 'XL', 'XXL'],
      colors: ['纯白', '经典黑', '雾霾蓝'],
      categoryId: 1,
      parameters: [
        { label: '品牌', value: '时尚优品' },
        { label: '材质', value: '100%纯棉' },
        { label: '产地', value: '广东广州' },
        { label: '洗涤方式', value: '支持机洗' },
        { label: '适用季节', value: '春夏秋' }
      ]
    },
    {
      id: 2,
      name: '潮流牛仔裤',
      price: 199,
      originalPrice: 359,
      sales: 1820,
      stock: 50,
      description: '修身版型，时尚百搭，高品质牛仔面料，耐磨舒适',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20jeans%20women%20blue%20denim%20front&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20jeans%20women%20blue%20denim%20back&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20jeans%20women%20blue%20denim%20detail&image_size=square_hd'
      ],
      specs: ['26', '27', '28', '29', '30', '31', '32'],
      colors: ['深蓝', '浅蓝', '黑色'],
      categoryId: 1,
      parameters: [
        { label: '品牌', value: '潮流前线' },
        { label: '材质', value: '95%棉 5%氨纶' },
        { label: '产地', value: '浙江温州' },
        { label: '洗涤方式', value: '冷水洗涤' },
        { label: '适用季节', value: '四季' }
      ]
    },
    {
      id: 3,
      name: '印花连衣裙',
      price: 259,
      originalPrice: 459,
      sales: 1234,
      stock: 70,
      description: '优雅印花设计，轻盈飘逸，适合约会和度假',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=floral%20print%20dress%20elegant%20summer%20women%20fashion&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=floral%20print%20dress%20elegant%20summer%20women%20back&image_size=square_hd'
      ],
      specs: ['S', 'M', 'L', 'XL'],
      colors: ['粉色', '蓝色', '绿色'],
      categoryId: 1,
      parameters: [
        { label: '品牌', value: '花语女装' },
        { label: '材质', value: '雪纺' },
        { label: '产地', value: '杭州' },
        { label: '风格', value: '甜美' },
        { label: '适用季节', value: '春夏' }
      ]
    },
    {
      id: 4,
      name: '针织开衫',
      price: 169,
      originalPrice: 299,
      sales: 890,
      stock: 85,
      description: '柔软舒适针织面料，百搭开衫，春秋必备',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=knit%20cardigan%20women%20casual%20fashion%20front&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=knit%20cardigan%20women%20casual%20fashion%20detail&image_size=square_hd'
      ],
      specs: ['均码'],
      colors: ['米色', '灰色', '粉色', '白色'],
      categoryId: 1,
      parameters: [
        { label: '品牌', value: '温暖时光' },
        { label: '材质', value: '腈纶+羊毛' },
        { label: '产地', value: '上海' },
        { label: '厚度', value: '适中' },
        { label: '适用季节', value: '春秋' }
      ]
    },
    {
      id: 5,
      name: '高腰阔腿裤',
      price: 189,
      originalPrice: 329,
      sales: 1567,
      stock: 60,
      description: '高腰设计显腿长，阔腿版型显瘦，舒适百搭',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=high%20waist%20wide%20leg%20pants%20women%20fashion&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=high%20waist%20wide%20leg%20pants%20women%20side&image_size=square_hd'
      ],
      specs: ['26', '27', '28', '29', '30'],
      colors: ['黑色', '米色', '灰色'],
      categoryId: 1,
      parameters: [
        { label: '品牌', value: '时尚工坊' },
        { label: '材质', value: '聚酯纤维' },
        { label: '产地', value: '广州' },
        { label: '版型', value: '阔腿' },
        { label: '适用季节', value: '四季' }
      ]
    },
    {
      id: 6,
      name: '吊带背心',
      price: 59,
      originalPrice: 99,
      sales: 3210,
      stock: 150,
      description: '简约百搭吊带背心，基础款必备',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cami%20top%20women%20basic%20fashion%20simple&image_size=square_hd'
      ],
      specs: ['S', 'M', 'L', 'XL'],
      colors: ['白色', '黑色', '肤色'],
      categoryId: 1,
      parameters: [
        { label: '品牌', value: '基础优选' },
        { label: '材质', value: '纯棉' },
        { label: '产地', value: '东莞' },
        { label: '款式', value: '吊带' },
        { label: '适用季节', value: '春夏' }
      ]
    },
    {
      id: 7,
      name: '商务衬衫',
      price: 159,
      originalPrice: 259,
      sales: 1567,
      stock: 60,
      description: '简约设计，品质面料，免烫处理，适合商务场合',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=business%20shirt%20men%20formal%20white%20front&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=business%20shirt%20men%20formal%20white%20side&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=business%20shirt%20men%20formal%20white%20detail&image_size=square_hd'
      ],
      specs: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: ['白色', '蓝色', '灰色'],
      categoryId: 2,
      parameters: [
        { label: '品牌', value: '绅士风范' },
        { label: '材质', value: '纯棉免烫' },
        { label: '产地', value: '江苏南通' },
        { label: '版型', value: '修身' },
        { label: '适用场景', value: '商务/正式' }
      ]
    },
    {
      id: 8,
      name: '休闲POLO衫',
      price: 129,
      originalPrice: 199,
      sales: 2100,
      stock: 90,
      description: '经典POLO领设计，舒适透气，休闲商务皆宜',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=polo%20shirt%20men%20casual%20business%20front&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=polo%20shirt%20men%20casual%20business%20detail&image_size=square_hd'
      ],
      specs: ['M', 'L', 'XL', 'XXL', 'XXXL'],
      colors: ['白色', '黑色', '藏蓝', '酒红'],
      categoryId: 2,
      parameters: [
        { label: '品牌', value: '休闲世家' },
        { label: '材质', value: '纯棉珠地网眼' },
        { label: '产地', value: '佛山' },
        { label: '版型', value: '常规' },
        { label: '适用场景', value: '休闲/商务' }
      ]
    },
    {
      id: 9,
      name: '西装外套',
      price: 459,
      originalPrice: 799,
      sales: 678,
      stock: 40,
      description: '修身版型西装，高品质面料，商务必备',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=men%20blazer%20suit%20jacket%20business%20formal&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=men%20blazer%20suit%20jacket%20business%20side&image_size=square_hd'
      ],
      specs: ['M', 'L', 'XL', 'XXL'],
      colors: ['黑色', '深蓝色', '灰色'],
      categoryId: 2,
      parameters: [
        { label: '品牌', value: '商务精英' },
        { label: '材质', value: '羊毛混纺' },
        { label: '产地', value: '宁波' },
        { label: '版型', value: '修身' },
        { label: '适用场景', value: '商务/正式' }
      ]
    },
    {
      id: 10,
      name: '休闲长裤',
      price: 139,
      originalPrice: 239,
      sales: 1890,
      stock: 85,
      description: '舒适休闲长裤，宽松版型，日常百搭',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=men%20casual%20pants%20trousers%20comfortable%20fashion&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=men%20casual%20pants%20trousers%20side&image_size=square_hd'
      ],
      specs: ['28', '29', '30', '31', '32', '33', '34'],
      colors: ['黑色', '深蓝色', '卡其色'],
      categoryId: 2,
      parameters: [
        { label: '品牌', value: '休闲生活' },
        { label: '材质', value: '棉混纺' },
        { label: '产地', value: '中山' },
        { label: '版型', value: '直筒' },
        { label: '适用场景', value: '日常休闲' }
      ]
    },
    {
      id: 11,
      name: '运动休闲鞋',
      price: 299,
      originalPrice: 499,
      sales: 3421,
      stock: 80,
      description: '轻便舒适，防滑耐磨，透气网面设计，适合日常休闲和运动',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sports%20casual%20shoes%20white%20sneakers%20front&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sports%20casual%20shoes%20white%20sneakers%20side&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sports%20casual%20shoes%20white%20sneakers%20detail&image_size=square_hd'
      ],
      specs: ['36', '37', '38', '39', '40', '41', '42', '43', '44'],
      colors: ['白色', '黑色', '灰色'],
      categoryId: 3,
      parameters: [
        { label: '品牌', value: '运动达人' },
        { label: '材质', value: '网面+橡胶底' },
        { label: '产地', value: '福建莆田' },
        { label: '功能', value: '透气/防滑' },
        { label: '适用季节', value: '春夏秋' }
      ]
    },
    {
      id: 12,
      name: '商务皮鞋',
      price: 399,
      originalPrice: 699,
      sales: 890,
      stock: 55,
      description: '头层牛皮商务皮鞋，舒适透气，经典款式',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=business%20leather%20shoes%20men%20formal%20front&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=business%20leather%20shoes%20men%20formal%20side&image_size=square_hd'
      ],
      specs: ['38', '39', '40', '41', '42', '43', '44', '45'],
      colors: ['黑色', '棕色'],
      categoryId: 3,
      parameters: [
        { label: '品牌', value: '皮鞋世家' },
        { label: '材质', value: '头层牛皮' },
        { label: '产地', value: '温州' },
        { label: '鞋底', value: '橡胶底' },
        { label: '适用场景', value: '商务/正式' }
      ]
    },
    {
      id: 13,
      name: '高帮帆布鞋',
      price: 129,
      originalPrice: 199,
      sales: 2345,
      stock: 120,
      description: '经典高帮帆布鞋，潮流百搭，青春时尚',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=high%20top%20canvas%20shoes%20sneakers%20fashion&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=high%20top%20canvas%20shoes%20sneakers%20side&image_size=square_hd'
      ],
      specs: ['35', '36', '37', '38', '39', '40', '41', '42', '43', '44'],
      colors: ['白色', '黑色', '红色', '蓝色'],
      categoryId: 3,
      parameters: [
        { label: '品牌', value: '青春潮流' },
        { label: '材质', value: '帆布+橡胶底' },
        { label: '产地', value: '泉州' },
        { label: '款式', value: '高帮' },
        { label: '适用场景', value: '日常休闲' }
      ]
    },
    {
      id: 14,
      name: '雪地靴',
      price: 299,
      originalPrice: 499,
      sales: 456,
      stock: 35,
      description: '保暖雪地靴，加绒加厚，冬季必备',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=snow%20boots%20winter%20warm%20women%20fashion&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=snow%20boots%20winter%20warm%20women%20side&image_size=square_hd'
      ],
      specs: ['36', '37', '38', '39', '40', '41'],
      colors: ['黑色', '米色', '灰色'],
      categoryId: 3,
      parameters: [
        { label: '品牌', value: '温暖冬季' },
        { label: '材质', value: '牛皮+羊毛内里' },
        { label: '产地', value: '东北' },
        { label: '保暖性', value: '加厚' },
        { label: '适用季节', value: '冬季' }
      ]
    },
    {
      id: 15,
      name: '品牌手提包',
      price: 399,
      originalPrice: 599,
      sales: 892,
      stock: 30,
      description: '真皮材质，精致做工，大容量设计，适合日常通勤',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20handbag%20leather%20elegant%20purse%20front&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20handbag%20leather%20elegant%20purse%20side&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20handbag%20leather%20elegant%20purse%20detail&image_size=square_hd'
      ],
      specs: ['小号', '中号', '大号'],
      colors: ['黑色', '棕色', '酒红'],
      categoryId: 4,
      parameters: [
        { label: '品牌', value: '名品汇' },
        { label: '材质', value: '头层牛皮' },
        { label: '产地', value: '广东深圳' },
        { label: '容量', value: '约8L' },
        { label: '风格', value: '商务休闲' }
      ]
    },
    {
      id: 16,
      name: '双肩背包',
      price: 179,
      originalPrice: 299,
      sales: 1890,
      stock: 95,
      description: '大容量双肩背包，多功能隔层，适合学生和旅行',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=backpack%20school%20travel%20casual%20fashion&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=backpack%20school%20travel%20casual%20side&image_size=square_hd'
      ],
      specs: ['标准版', '加大版'],
      colors: ['黑色', '灰色', '蓝色', '红色'],
      categoryId: 4,
      parameters: [
        { label: '品牌', value: '旅行家' },
        { label: '材质', value: '防水尼龙' },
        { label: '产地', value: '福建' },
        { label: '容量', value: '25L' },
        { label: '功能', value: '防水/多隔层' }
      ]
    },
    {
      id: 17,
      name: '斜挎小包',
      price: 99,
      originalPrice: 169,
      sales: 2345,
      stock: 150,
      description: '时尚斜挎小包，轻便小巧，适合日常出行',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=crossbody%20bag%20small%20fashion%20women%20casual&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=crossbody%20bag%20small%20fashion%20women%20detail&image_size=square_hd'
      ],
      specs: ['均码'],
      colors: ['黑色', '白色', '粉色', '绿色'],
      categoryId: 4,
      parameters: [
        { label: '品牌', value: '迷你时尚' },
        { label: '材质', value: 'PU皮' },
        { label: '产地', value: '广州' },
        { label: '容量', value: '约2L' },
        { label: '风格', value: '休闲' }
      ]
    },
    {
      id: 18,
      name: '旅行箱',
      price: 459,
      originalPrice: 799,
      sales: 567,
      stock: 45,
      description: '大容量旅行箱，万向轮设计，坚固耐用',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=travel%20luggage%20suitcase%20hard%20shell%20modern&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=travel%20luggage%20suitcase%20hard%20shell%20side&image_size=square_hd'
      ],
      specs: ['20寸', '24寸', '28寸'],
      colors: ['黑色', '银色', '蓝色', '红色'],
      categoryId: 4,
      parameters: [
        { label: '品牌', value: '旅行者' },
        { label: '材质', value: 'ABS+PC' },
        { label: '产地', value: '浙江' },
        { label: '轮子', value: '万向轮' },
        { label: '锁具', value: 'TSA密码锁' }
      ]
    },
    {
      id: 19,
      name: '时尚太阳镜',
      price: 129,
      originalPrice: 259,
      sales: 1678,
      stock: 100,
      description: '防紫外线太阳镜，时尚设计，出行必备',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20sunglasses%20modern%20stylish%20accessory&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20sunglasses%20modern%20stylish%20detail&image_size=square_hd'
      ],
      specs: ['均码'],
      colors: ['黑色', '棕色', '蓝色', '粉色'],
      categoryId: 5,
      parameters: [
        { label: '品牌', value: '阳光时尚' },
        { label: '镜片', value: '偏光镜片' },
        { label: '材质', value: 'TR90镜架' },
        { label: '功能', value: '防UV400' },
        { label: '风格', value: '潮流' }
      ]
    },
    {
      id: 20,
      name: '真皮皮带',
      price: 89,
      originalPrice: 159,
      sales: 2100,
      stock: 120,
      description: '头层牛皮皮带，自动扣设计，商务休闲皆宜',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=leather%20belt%20men%20business%20fashion&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=leather%20belt%20men%20business%20buckle&image_size=square_hd'
      ],
      specs: ['105cm', '110cm', '115cm', '120cm'],
      colors: ['黑色', '棕色'],
      categoryId: 5,
      parameters: [
        { label: '品牌', value: '经典皮具' },
        { label: '材质', value: '头层牛皮' },
        { label: '产地', value: '广州' },
        { label: '扣头', value: '自动扣' },
        { label: '风格', value: '商务休闲' }
      ]
    },
    {
      id: 21,
      name: '时尚围巾',
      price: 79,
      originalPrice: 139,
      sales: 1345,
      stock: 110,
      description: '柔软舒适围巾，多种颜色可选，秋冬必备',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20scarf%20soft%20winter%20accessory&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20scarf%20soft%20winter%20detail&image_size=square_hd'
      ],
      specs: ['均码'],
      colors: ['米色', '灰色', '黑色', '红色', '粉色', '蓝色'],
      categoryId: 5,
      parameters: [
        { label: '品牌', value: '温暖配饰' },
        { label: '材质', value: '羊毛混纺' },
        { label: '产地', value: '内蒙古' },
        { label: '尺寸', value: '200x70cm' },
        { label: '适用季节', value: '秋冬' }
      ]
    },
    {
      id: 22,
      name: '机械手表',
      price: 599,
      originalPrice: 999,
      sales: 789,
      stock: 40,
      description: '经典机械手表，精密机芯，商务风格',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mechanical%20watch%20luxury%20business%20men&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mechanical%20watch%20luxury%20business%20detail&image_size=square_hd'
      ],
      specs: ['42mm'],
      colors: ['银色', '黑色', '金色'],
      categoryId: 5,
      parameters: [
        { label: '品牌', value: '时间大师' },
        { label: '机芯', value: '自动机械' },
        { label: '表壳', value: '精钢' },
        { label: '防水', value: '50米' },
        { label: '风格', value: '商务' }
      ]
    },
    {
      id: 23,
      name: '智能手表',
      price: 999,
      originalPrice: 1299,
      sales: 456,
      stock: 25,
      description: '多功能智能穿戴设备，心率监测，运动追踪，消息提醒',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20watch%20modern%20fitness%20tracker%20front&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20watch%20modern%20fitness%20tracker%20side&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20watch%20modern%20fitness%20tracker%20screen&image_size=square_hd'
      ],
      specs: ['42mm', '46mm'],
      colors: ['银色', '黑色', '金色'],
      categoryId: 6,
      parameters: [
        { label: '品牌', value: '智科技' },
        { label: '屏幕', value: 'AMOLED 1.43寸' },
        { label: '续航', value: '7天' },
        { label: '功能', value: '心率/血氧/GPS' },
        { label: '防水', value: '5ATM' }
      ]
    },
    {
      id: 24,
      name: '蓝牙耳机',
      price: 299,
      originalPrice: 499,
      sales: 2345,
      stock: 100,
      description: '真无线蓝牙耳机，主动降噪，高音质',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=wireless%20bluetooth%20earbuds%20modern%20tech&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=wireless%20bluetooth%20earbuds%20case&image_size=square_hd'
      ],
      specs: ['标准版'],
      colors: ['白色', '黑色'],
      categoryId: 6,
      parameters: [
        { label: '品牌', value: '音享科技' },
        { label: '蓝牙', value: '5.3' },
        { label: '续航', value: '单耳6h，充电盒24h' },
        { label: '功能', value: '主动降噪' },
        { label: '防水', value: 'IPX4' }
      ]
    },
    {
      id: 25,
      name: '平板电脑',
      price: 2999,
      originalPrice: 3999,
      sales: 234,
      stock: 30,
      description: '轻薄便携平板电脑，高清屏幕，强劲性能',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=tablet%20pc%20modern%20slim%20technology&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=tablet%20pc%20modern%20slim%20side&image_size=square_hd'
      ],
      specs: ['64GB', '128GB', '256GB'],
      colors: ['银色', '深空灰'],
      categoryId: 6,
      parameters: [
        { label: '品牌', value: '智联科技' },
        { label: '屏幕', value: '10.9寸LCD' },
        { label: '处理器', value: '八核' },
        { label: '系统', value: '安卓14' },
        { label: '电池', value: '7500mAh' }
      ]
    },
    {
      id: 26,
      name: '无线充电宝',
      price: 159,
      originalPrice: 259,
      sales: 1890,
      stock: 85,
      description: '大容量无线充电宝，支持有线无线双充',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=power%20bank%20wireless%20charger%20modern&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=power%20bank%20wireless%20charger%20detail&image_size=square_hd'
      ],
      specs: ['10000mAh', '20000mAh'],
      colors: ['白色', '黑色'],
      categoryId: 6,
      parameters: [
        { label: '品牌', value: '能量源' },
        { label: '容量', value: '20000mAh' },
        { label: '输出', value: '22.5W有线/15W无线' },
        { label: '接口', value: 'USB-C/USB-A' },
        { label: '功能', value: '无线充电' }
      ]
    },
    {
      id: 27,
      name: '简约台灯',
      price: 129,
      originalPrice: 199,
      sales: 1567,
      stock: 200,
      description: '简约设计台灯，无极调光，护眼无频闪',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20minimalist%20desk%20lamp%20LED%20white&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20minimalist%20desk%20lamp%20detail&image_size=square_hd'
      ],
      specs: ['暖白光', '自然光', '冷白光'],
      colors: ['白色', '黑色', '金色'],
      categoryId: 7,
      parameters: [
        { label: '品牌', value: '光明家居' },
        { label: '光源', value: 'LED' },
        { label: '亮度', value: '800lm' },
        { label: '色温', value: '3000K-6000K' },
        { label: '功率', value: '12W' }
      ]
    },
    {
      id: 28,
      name: '纯棉四件套',
      price: 299,
      originalPrice: 499,
      sales: 890,
      stock: 100,
      description: '100%纯棉四件套，亲肤舒适，多色可选',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cotton%20bedding%20set%20four%20pieces%20elegant&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cotton%20bedding%20set%20detail&image_size=square_hd'
      ],
      specs: ['1.5m床', '1.8m床', '2.0m床'],
      colors: ['浅蓝', '米色', '灰色', '粉色'],
      categoryId: 7,
      parameters: [
        { label: '品牌', value: '温馨家纺' },
        { label: '材质', value: '100%纯棉' },
        { label: '工艺', value: '活性印染' },
        { label: '尺寸', value: '标准款' },
        { label: '风格', value: '简约' }
      ]
    },
    {
      id: 29,
      name: '坚果礼盒',
      price: 169,
      originalPrice: 259,
      sales: 2345,
      stock: 300,
      description: '精选坚果礼盒，6种口味，送礼佳品',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mixed%20nuts%20gift%20box%20premium%20assortment&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mixed%20nuts%20variety%20closeup&image_size=square_hd'
      ],
      specs: ['500g', '1000g', '1500g'],
      colors: ['经典红', '典雅黑'],
      categoryId: 8,
      parameters: [
        { label: '品牌', value: '良品优选' },
        { label: '保质期', value: '12个月' },
        { label: '种类', value: '6种坚果' },
        { label: '产地', value: '新疆' },
        { label: '包装', value: '礼盒装' }
      ]
    },
    {
      id: 30,
      name: '进口巧克力',
      price: 89,
      originalPrice: 139,
      sales: 1890,
      stock: 150,
      description: '比利时进口巧克力，丝滑口感，多种口味',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=belgian%20chocolate%20premium%20assorted&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chocolate%20pieces%20closeup%20delicious&image_size=square_hd'
      ],
      specs: ['100g', '200g', '300g'],
      colors: ['黑巧', '牛奶', '榛子', '抹茶'],
      categoryId: 8,
      parameters: [
        { label: '品牌', value: '可可世家' },
        { label: '产地', value: '比利时' },
        { label: '可可含量', value: '70%+' },
        { label: '保质期', value: '18个月' },
        { label: '口味', value: '多种' }
      ]
    },
    {
      id: 31,
      name: '精华液套装',
      price: 399,
      originalPrice: 599,
      sales: 1234,
      stock: 80,
      description: '护肤精华液套装，补水保湿，提亮肤色',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=skincare%20serum%20set%20luxury%20beauty%20products&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=skincare%20serum%20bottle%20elegant&image_size=square_hd'
      ],
      specs: ['30ml', '50ml', '100ml'],
      colors: ['透明', '粉色', '蓝色'],
      categoryId: 9,
      parameters: [
        { label: '品牌', value: '美肌坊' },
        { label: '功效', value: '补水/保湿/提亮' },
        { label: '成分', value: '玻尿酸/烟酰胺' },
        { label: '肤质', value: '通用' },
        { label: '保质期', value: '3年' }
      ]
    },
    {
      id: 32,
      name: '口红礼盒',
      price: 259,
      originalPrice: 399,
      sales: 2100,
      stock: 120,
      description: '多色口红礼盒，显色度高，持久不脱色',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=lipstick%20gift%20set%20luxury%20cosmetics&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=lipstick%20collection%20various%20shades&image_size=square_hd'
      ],
      specs: ['迷你装', '正装', '礼盒装'],
      colors: ['正红', '豆沙', '玫瑰', '橘红'],
      categoryId: 9,
      parameters: [
        { label: '品牌', value: '彩妆世家' },
        { label: '质地', value: '丝绒哑光' },
        { label: '持久度', value: '8小时' },
        { label: '色系', value: '多色' },
        { label: '包装', value: '精美礼盒' }
      ]
    },
    {
      id: 33,
      name: '婴儿纸尿裤',
      price: 129,
      originalPrice: 199,
      sales: 3456,
      stock: 500,
      description: '超薄透气婴儿纸尿裤，柔软舒适，不侧漏',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=baby%20diaper%20pack%20premium%20quality&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=baby%20diaper%20soft%20comfortable&image_size=square_hd'
      ],
      specs: ['NB', 'S', 'M', 'L', 'XL', 'XXL'],
      colors: ['白色'],
      categoryId: 10,
      parameters: [
        { label: '品牌', value: '妈咪宝贝' },
        { label: '适用体重', value: '按尺码' },
        { label: '特点', value: '超薄/透气/防漏' },
        { label: '片数', value: '60片/包' },
        { label: '保质期', value: '3年' }
      ]
    },
    {
      id: 34,
      name: '婴儿奶粉',
      price: 299,
      originalPrice: 459,
      sales: 1890,
      stock: 200,
      description: '进口奶源婴儿配方奶粉，营养全面，易吸收',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=baby%20formula%20milk%20powder%20premium&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=baby%20formula%20can%20nutrition&image_size=square_hd'
      ],
      specs: ['1段', '2段', '3段'],
      colors: ['罐装'],
      categoryId: 10,
      parameters: [
        { label: '品牌', value: '优贝乐' },
        { label: '产地', value: '新西兰' },
        { label: '净含量', value: '900g' },
        { label: '适用年龄', value: '按段数' },
        { label: '配方', value: 'OPO结构脂' }
      ]
    },
    {
      id: 35,
      name: '瑜伽垫',
      price: 89,
      originalPrice: 149,
      sales: 2345,
      stock: 300,
      description: '专业瑜伽垫，防滑耐用，环保材质',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=yoga%20mat%20professional%20fitness%20purple&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=yoga%20mat%20texture%20detail&image_size=square_hd'
      ],
      specs: ['4mm', '6mm', '8mm'],
      colors: ['紫色', '蓝色', '绿色', '灰色'],
      categoryId: 11,
      parameters: [
        { label: '品牌', value: '运动达人' },
        { label: '材质', value: 'TPE环保材质' },
        { label: '尺寸', value: '183x61cm' },
        { label: '厚度', value: '6mm' },
        { label: '特点', value: '防滑/环保/耐用' }
      ]
    },
    {
      id: 36,
      name: '运动水壶',
      price: 59,
      originalPrice: 99,
      sales: 3456,
      stock: 400,
      description: '大容量运动水壶，防漏设计，便携耐用',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sports%20water%20bottle%20modern%20design&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sports%20water%20bottle%20detail&image_size=square_hd'
      ],
      specs: ['500ml', '750ml', '1000ml'],
      colors: ['白色', '黑色', '蓝色', '绿色'],
      categoryId: 11,
      parameters: [
        { label: '品牌', value: '活力运动' },
        { label: '材质', value: 'Tritan' },
        { label: '容量', value: '750ml' },
        { label: '特点', value: '防漏/便携/耐摔' },
        { label: '适用场景', value: '运动/户外' }
      ]
    },
    {
      id: 37,
      name: '文学小说',
      price: 49,
      originalPrice: 79,
      sales: 1890,
      stock: 500,
      description: '经典文学小说，精装典藏版，值得收藏',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=classic%20literature%20book%20hardcover%20elegant&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=book%20collection%20literature&image_size=square_hd'
      ],
      specs: ['平装', '精装'],
      colors: ['经典黑', '典雅蓝'],
      categoryId: 12,
      parameters: [
        { label: '品牌', value: '经典书局' },
        { label: '作者', value: '知名作家' },
        { label: '页数', value: '320页' },
        { label: '装帧', value: '精装' },
        { label: 'ISBN', value: '978-7-xxxx-xxxx-x' }
      ]
    },
    {
      id: 38,
      name: '儿童绘本',
      price: 35,
      originalPrice: 59,
      sales: 2345,
      stock: 600,
      description: '精美儿童绘本，彩图印刷，适合3-8岁儿童',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=children%20picture%20book%20colorful%20illustration&image_size=square_hd',
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=children%20book%20cute%20cartoon&image_size=square_hd'
      ],
      specs: ['单本', '套装'],
      colors: ['彩色'],
      categoryId: 12,
      parameters: [
        { label: '品牌', value: '童趣出版社' },
        { label: '适用年龄', value: '3-8岁' },
        { label: '页数', value: '48页' },
        { label: '印刷', value: '全彩' },
        { label: '装帧', value: '平装' }
      ]
    },
    {
      id: 101,
      name: '限时T恤特价',
      price: 59,
      originalPrice: 159,
      sales: 78,
      stock: 100,
      description: '限时特价T恤，优质面料，舒适透气',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20casual%20t-shirt%20white%20cotton%20minimalist%20style&image_size=square_hd'
      ],
      specs: ['M', 'L', 'XL'],
      colors: ['白色', '黑色'],
      categoryId: 1,
      parameters: [
        { label: '品牌', value: '超值优选' },
        { label: '材质', value: '纯棉' },
        { label: '产地', value: '广东' }
      ]
    },
    {
      id: 102,
      name: '运动鞋秒杀',
      price: 159,
      originalPrice: 399,
      sales: 45,
      stock: 100,
      description: '轻便运动鞋，限时秒杀',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20sports%20sneakers%20white%20running%20shoes&image_size=square_hd'
      ],
      specs: ['37', '38', '39', '40', '41'],
      colors: ['白色'],
      categoryId: 3,
      parameters: [
        { label: '品牌', value: '运动潮牌' },
        { label: '材质', value: '网面' },
        { label: '产地', value: '福建' }
      ]
    },
    {
      id: 103,
      name: '品牌包包抢购',
      price: 199,
      originalPrice: 599,
      sales: 90,
      stock: 100,
      description: '品牌包包限时抢购',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20handbag%20leather%20fashion%20elegant%20purse&image_size=square_hd'
      ],
      specs: ['小号', '中号'],
      colors: ['黑色', '棕色'],
      categoryId: 4,
      parameters: [
        { label: '品牌', value: '时尚包坊' },
        { label: '材质', value: 'PU皮' },
        { label: '产地', value: '广州' }
      ]
    },
    {
      id: 104,
      name: '智能手表特惠',
      price: 299,
      originalPrice: 799,
      sales: 60,
      stock: 100,
      description: '智能手表特惠活动',
      images: [
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20watch%20modern%20fitness%20tracker%20elegant%20design&image_size=square_hd'
      ],
      specs: ['42mm'],
      colors: ['黑色', '银色'],
      categoryId: 6,
      parameters: [
        { label: '品牌', value: '智能生活' },
        { label: '屏幕', value: 'TFT' },
        { label: '续航', value: '3天' }
      ]
    }
  ])

  const flashSaleProducts = ref([
    { id: 101, name: '限时T恤特价', price: 59, originalPrice: 159, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20casual%20t-shirt%20white%20cotton%20minimalist%20style&image_size=square', sold: 78, total: 100 },
    { id: 102, name: '运动鞋秒杀', price: 159, originalPrice: 399, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20sports%20sneakers%20white%20running%20shoes&image_size=square', sold: 45, total: 100 },
    { id: 103, name: '品牌包包抢购', price: 199, originalPrice: 599, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20handbag%20leather%20fashion%20elegant%20purse&image_size=square', sold: 90, total: 100 },
    { id: 104, name: '智能手表特惠', price: 299, originalPrice: 799, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20watch%20modern%20fitness%20tracker%20elegant%20design&image_size=square', sold: 60, total: 100 }
  ])

  const getProductById = (id) => {
    const parsedId = parseInt(id)
    if (!isNaN(parsedId)) {
      return products.value.find(p => p.id === parsedId)
    }
    return products.value.find(p => String(p.id) === String(id))
  }

  const getProductsByCategory = (categoryId) => {
    return products.value.filter(p => p.categoryId === parseInt(categoryId))
  }

  return {
    products,
    flashSaleProducts,
    getProductById,
    getProductsByCategory
  }
})