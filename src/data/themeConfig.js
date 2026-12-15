// Static theme configuration (backgrounds, videos, sounds, descriptions)
// Dishes will be loaded dynamically from markdown files, with fallback to static data
import { themes as staticThemes } from './themes';

export const themeConfig = [
  {
    name: "Korean Netflix Night",
    hidden: true,
    koreanName: "넷플릭스 밤",
    notionThemeName: "Korean Netflix Night", // This should match the "Theme" select value in Notion
    description: "Set the vibe for your next K-drama binge with the trendiest Korean street snacks — from tteokbokki to corn dogs — perfect for a cozy night on the couch.",
    koreanDescription: "퇴근 후 넷플릭스 K-드라마와 함께하기 좋은 길거리 음식, 간식으로 편안한 시간을 즐겨보세요 — 떡볶이부터 핫도그까지 — 오늘도 고생 많았습니다.",
    /*background: "/Themes/korean-drama-night.jpg",*/
    video: "/Videos/korean-drama-night.mp4",
    sound: "/Sounds/korean-drama-night.mp3",
    dishes: staticThemes.find(t => t.name === "Korean Netflix Night")?.dishes || []
  },
  {
    name: "Weekend Korean BBQ at Home",
    koreanName: "주말 삽결살 파티",
    notionThemeName: "Weekend Korean BBQ at Home",
    description: "After cooking all week, Mum could take it easy on samgyeopsal and beef weekends. The table filled up with lettuce, perilla leaves, mushrooms and rinsed kimchi, while Dad grilled and showed me how. I'm not sure he was a grill master, but I can still hear that "Ahh, that hits the spot!"",
    koreanDescription: "일주일 내내 주방에서 고생하신 엄마가 유일하게 쉴 수 있는 날, 바로 삼겹살과 소고기를 굽는 주말이었어요. 식탁 위엔 상추, 깻잎, 버섯에 묵은지까지 한가득 차려지고, 아빠는 고기를 구우며 저에게 굽기 비법을 전수해 주셨죠. 아빠가 진짜 '고기 굽기 장인'이었는지는 잘 모르겠지만, 고기 한 점에 '캬,좋다' 하시던 아빠의 감탄사는 지금도 귓가에 생생해요.",
    background: "/Themes/weekend-bbq-home.png",
    // video: "/Videos/korean-bbq.mp4",
    sound: "/Sounds/korean-bbq.mp3",
    dishes: staticThemes.find(t => t.name === "Korean BBQ Restaurant")?.dishes || []
  },
  {
    name: "Han River",
    koreanName: "한강 공원",
    notionThemeName: "Han River",
    description: "In my busy twenties, I'd daydream every time I passed the Han River. A mat on the grass, gimbap and potato salad sandwiches, and the sky turning orange. It could be a date with my husband or a long chat with my friends or even some evenings, you just want to sit outside. One day, for sure! I can't wait.",
    koreanDescription: "치열하게 살던 20대 시절, 한강을 지날 때면 늘 이런 상상을 하곤 했어요. 잔디밭에 돗자리를 펴고 앉아 김밥이랑 사라다빵을 먹으며 노을 지는 하늘을 바라보는 로망이요. 지금의 남편과의 데이트도 좋고, 친구들과의 끝없는 수다도 좋고, 그저 선선한 밤바람 쐬며 멍때리는 저녁도 좋겠죠. 한국에 가면 언젠간 꼭 하고 말 거예요. 벌써 설레네요!",
    background: "/Themes/Han-river.png",
    // video: "/Videos/han-gang.mp4",
    sound: "/Sounds/han-gang.mp3",
    dishes: staticThemes.find(t => t.name === "Han River")?.dishes || []
  },
  {
    name: "Cafe in Seoul",
    koreanName: "서울 카페",
    notionThemeName: "Cafe in Seoul",
    description: "In Korea, we often go to cafés more for the desserts than the coffee. Even after a big meal, there's always room for something sweet. Trends move fast, so there's something new to try, and it's as pretty as it is tasty. The camera eats first!",
    koreanDescription: "한국에서는 커피 마시러 카페에 간다기보다 디저트 먹으러 간다는 말이 더 맞을 거예요. 배부르게 밥을 먹고 나서도 '디저트 배'는 늘 따로 있으니까요. 유행이 워낙 빨라서 갈 때마다 새로운 메뉴가 쏟아지는데, 맛은 기본이고 비주얼까지 완벽해요. 일단 사진찍고 먹어봐야 겠죠?",
    background: "/Themes/Korean-cafe.png",
    // video: "/Videos/korean-cafe.mp4",
    sound: "/Sounds/korean-cafe.mp3",
    dishes: staticThemes.find(t => t.name === "Cafe in Seoul")?.dishes || []
  },
  {
    name: "Grandmother's House",
    hidden: true,
    koreanName: "할머니 집",
    notionThemeName: "Grandmother's House",
    description: "Step into a nostalgic Korean grand mother's house filled with warmth, tradition, and comforting sounds.\nDiscover classic homemade dishes like kimchi stew and banchan that bring back memories of family meals.",
    koreanDescription: "여름 방학이면 늘 찾아뵙던 할머니댁, 그리고 위로가 되는 소리로 가득한 향수를 불러일으키는 한국 할머니의 집으로 들어가보세요.\n 뭉근하게 조린 두부조림과 찌개등 전통 한국 레시피를 할머니 손 맛에서 느껴보세요.",
    /*background: "/Themes/korean-grandmother-house.jpg",*/
    video: "/Videos/grandmother-house.mp4",
    sound: "/Sounds/korean-grandmother-house.mp3",
    dishes: staticThemes.find(t => t.name === "Grandmother's House")?.dishes || []
  },
  {
    name: "Korean Dining Room",
    hidden: true,
    koreanName: "한국 가정식",
    notionThemeName: "Korean Dining Room",
    description: "Experience the warmth of a typical Korean home meal with a spread of side dishes, soups, meats, and stews. Set in a nostalgic 2000s dining room, the scene brings back the sounds and feelings of everyday family life.",
    koreanDescription: "일주일 내내 주방에서 고생하신 엄마가 유일하게 쉴 수 있는 날이 바로 삼겹살파티하는 주말이었어요. 식탁 위엔 상추, 깻잎, 버섯에 묵은지까지 한가득 차려지고, 아빠는 고기를 구우며 저에게 굽기 비법을 전수해 주셨죠. 아빠가 진짜 '고기 굽기 장인'이었는지는 잘 모르겠지만, 고기 한 점에 "캬, 죽인다!" 하시던 아빠의 감탄사는 지금도 귓가에 생생해요.",
    /*background: "/Themes/korean-dining-room.jpg",*/
    video: "/Videos/korean-dining-room.mp4",
    sound: "/Sounds/korean-dining-room.mp3",
    dishes: staticThemes.find(t => t.name === "Korean Dining Room")?.dishes || []
  },
  {
    name: "Namdaemun Market",
    koreanName: "남대문 시장",
    notionThemeName: "Namdaemun Market",
    description: "When I was little, I'd walk through the traditional market holding Mum's hand, past tteokbokki, fritters, steamed dumplings and street toast. One day I badly wanted a kkwabaegi, a Korean twisted doughnut, but couldn't bring myself to ask. On the way home, Mum bought me one. Nothing could have made me happier. I love that you can still find those flavours in markets all over Korea.",
    koreanDescription: "어릴 적 엄마 손을 꼭 잡고 시장 골목을 걷던 기억이 나요. 떡볶이, 튀김, 찐만두에 길거리 토스트까지 맛있는 냄새에 눈이 떨어지지 않았어요. 하루는 꽈배기가 너무 먹고 싶었는데 차마 사달라는 말이 안 떨어지더라고요. 그런데 집에 가는 길에 엄마가 슬쩍 하나를 사주셨는데, 그 순간 세상 다 가진 것처럼 행복했어요. 한국의 시장에 가면 여전히 그 시절의 맛을 만날 수 있다는 게 참 좋아요.",
    background: "/Themes/Traditioanl-market.png",
    // video: "/Videos/namdaemun-market.mp4",
    sound: "/Sounds/namdaemun-market.mp3",
    dishes: staticThemes.find(t => t.name === "Namdaemun Market")?.dishes || []
  },
  {
    name: "Pocha Night",
    hidden: true,
    koreanName: "불금 포장마차",
    notionThemeName: "Pocha Night",
    description: "Recreate Korea's most popular late-night vibe with spicy street food, soju, and the electric feel of a bustling pojangmacha under neon lights.",
    koreanDescription: "일반 식장에서는 찾아보기 어려운 이색적인 음식, 소주, 그리고 네온사인 아래 번화한 포장마차에서 가장 인기 있는 포장마차의 심야 분위기를 즐겨보세요. 밤새 달릴 준비 되셨나요?",
    /*background: "/Themes/pocha.jpg",*/
    video: "/Videos/pocha-night.mp4",
    sound: "/Sounds/pocha-night.mp3",
    dishes: staticThemes.find(t => t.name === "Pocha Night")?.dishes || []
  },
  {
    name: "Chuseok",
    koreanName: "추석",
    notionThemeName: "Chuseok",
    description: "At Chuseok, the smell of jeon filled my grandparents' living room. When all the relatives arrived, their little house was so packed there was hardly room to step. We sat around one big table and shared everything. Back then, I didn't appreciate the cool, refreshing nabak kimchi, or how special gujeolpan was, a platter of nine delicacies. Why did it take me so long?",
    koreanDescription: "추석이면 할머니 댁 거실은 고소한 전 부치는 냄새로 가득 찼어요. 친척들이 다 모이면 그 작은 집이 발 디딜 틈도 없이 꽉 찼죠. 커다란 상 하나에 다 같이 둘러앉아 음식을 나눠 먹곤 했어요. 그때는 시원하고 깔끔한 나박김치의 맛도, 아홉 가지 귀한 재료를 담아낸 구절판이 얼마나 정성스러운 음식인지도 잘 몰랐어요. 왜 철들고 나서야 그 맛을 알게 된 걸까요?",
    background: "/Themes/Chuseok.png",
    sound: "/Sounds/chuseok.mp3",
    dishes: staticThemes.find(t => t.name === "Chuseok")?.dishes || []
  }
];
