// Celebrity list (public birth dates). Shared by the celebrities, profile and compatibility pages.
window.CELEBS = [
  { id: 'messi', name: '리오넬 메시', en: 'Lionel Messi', nat: '아르헨티나', cat: '스포츠', date: '1987-06-24', gender: '남', desc: '세계 최고 축구 선수 중 한 명으로 평가받는 스트라이커.' },
  { id: 'jackma', name: '마윈', en: 'Jack Ma', nat: '중국', cat: '기업인', date: '1964-09-10', gender: '남', desc: '알리바바 그룹의 공동 창업자이자 전 회장.' },
  { id: 'streep', name: '메릴 스트립', en: 'Meryl Streep', nat: '미국', cat: '배우', date: '1949-06-22', gender: '여', desc: '아카데미상 3회 수상에 빛나는 전설적인 배우.' },
  { id: 'hawking', name: '스티븐 호킹', en: 'Stephen Hawking', nat: '영국', cat: '과학자', date: '1942-01-08', gender: '남', desc: '블랙홀 이론을 연구한 세계적인 물리학자.' },
  { id: 'anitta', name: '아니타', en: 'Anitta', nat: '브라질', cat: '가수', date: '1993-03-30', gender: '여', desc: '브라질을 대표하는 세계적인 팝스타.' },
  { id: 'merkel', name: '앙겔라 메르켈', en: 'Angela Merkel', nat: '독일', cat: '정치인', date: '1954-07-17', gender: '여', desc: '독일의 전 총리이자 유럽 정치의 핵심 인물.' },
  { id: 'ohtani', name: '오타니 쇼헤이', en: 'Shohei Ohtani', nat: '일본', cat: '스포츠', date: '1994-07-05', gender: '남', desc: '메이저리그를 대표하는 투타 겸업 야구 선수.' },
  { id: 'jungkook', name: '정국', en: 'Jeon Jung-kook', nat: '대한민국', cat: '가수', date: '1997-09-01', gender: '남', desc: '세계적인 K-POP 그룹 BTS의 멤버.' },
  { id: 'monet', name: '클로드 모네', en: 'Claude Monet', nat: '프랑스', cat: '예술가', date: '1840-11-14', gender: '남', desc: '인상주의 미술의 창시자로 알려진 프랑스 화가.' },
  { id: 'picasso', name: '파블로 피카소', en: 'Pablo Picasso', nat: '스페인', cat: '예술가', date: '1881-10-25', gender: '남', desc: '입체주의 미술을 창시한 20세기 최고의 화가.' }
];

// Portrait thumbnails: free-licensed files on Wikimedia Commons (loaded from there, not stored in this repo).
window.CELEB_PHOTOS = {
  messi: { file: "Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg", license: "CC BY-SA 4.0", artist: "Bryan Berlin" },
  jackma: { file: "20th_Anniversary_Schwab_Foundation_Gala_Dinner_(44887783681)_(cropped).jpg", license: "CC BY 2.0", artist: "Foundations World Economic Forum" },
  streep: { file: "Meryl_Streep-_Press_conference_for_the_film_\"The_Devil_Wears_Prada_2\"_-_55194765350_(cropped1).jpg", license: "CC BY-SA 4.0", artist: "Ministry of culture, sports and Tourism- Lee Jeong-woo" },
  hawking: { file: "Stephen_Hawking.StarChild.jpg", license: "Public domain", artist: "NASA" },
  anitta: { file: "27th_Latin_GRAMMY_Awards_-_Red_Carpet_0163-_Anitta_(cropped).jpg", license: "CC BY-SA 4.0", artist: "Jorge Jaramillo" },
  merkel: { file: "Angela_Merkel_2019_cropped.jpg", license: "CC BY-SA 4.0", artist: "Raimond Spekking" },
  ohtani: { file: "Dodgers_at_Nationals_(53677192000)_(cropped).jpg", license: "CC BY-SA 2.0", artist: "All-Pro Reels from District of Columbia, USA" },
  jungkook: { file: "Jung_Kook_of_BTS,_February_12,_2026_(1).png", license: "CC BY 4.0", artist: "K-POPIT 케이팝잇" },
  monet: { file: "Claude_Monet_1899_Nadar_crop.jpg", license: "Public domain", artist: "Nadar" },
  picasso: { file: "Pablo_picasso_1.jpg", license: "Public domain", artist: "Argentina. Revista Vea y Lea" },
};
