// ==========================================================================
// 🏛️ 신구대학교 건축학과 진기왕 기말 연구 아카이브
// Category 1: 유명 건축물 10선 (works)
// Category 2: 거장 건축가 10인 (architects)
// ==========================================================================
const archiveData = [
    // ----------------------------------------------------
    // [Category 1] 유명 건축물 10선 (Iconic Works 10)
    // ----------------------------------------------------
    {
        id: 1,
        type: "work",
        category: "work",
        title: "낙수장 (Fallingwater)",
        subtitle: "Frank Lloyd Wright, 1939",
        year: "1939년 완공",
        meta1_label: "설계자",
        meta1_val: "프랭크 로이드 라이트 (Frank Lloyd Wright)",
        meta2_label: "대지위치",
        meta2_val: "미국 펜실베이니아주 밀런 (Bear Run)",
        meta3_label: "구조 및 재료",
        meta3_val: "철근콘크리트 캔틸레버 슬래브, 현장 조달 천연 사암, 철골 창호",
        concept: "유기적 건축(Organic Architecture)의 정점. 건물이 폭포를 바라보는 관망자가 아니라, 폭포 위에 대담한 캔틸레버(돌출보) 테라스를 뻗어 바위 암반과 숲, 물줄기와 완전한 하나를 이루도록 설계되었습니다. 내부와 외부의 경계를 허무는 라이트 특유의 공간 연속성이 돋보입니다.",
        features: [
            "폭포 바로 위에 떠 있는 대형 캔틸레버 테라스 시스템",
            "자연석을 실내 바닥과 벽난로로 직접 끌어들인 지형 순응형 공간",
            "수평선을 강조하여 대지와의 일체감을 극대화한 프레리(Prairie) 양식의 진화"
        ],
        thumb: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80",
        images: [
            "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
        ]
    },
    {
        id: 2,
        type: "work",
        category: "work",
        title: "빌라 사보아 (Villa Savoye)",
        subtitle: "Le Corbusier, 1931",
        year: "1931년 완공",
        meta1_label: "설계자",
        meta1_val: "르 코르뷔지에 (Le Corbusier)",
        meta2_label: "대지위치",
        meta2_val: "프랑스 일드프랑스 푸아시 (Poissy)",
        meta3_label: "구조 및 재료",
        meta3_val: "철근콘크리트 기둥-보 (도미노 시스템), 백색 스터코 회반죽 외벽",
        concept: "20세기 근대 건축의 선언문이자 '살기 위한 기계(Machine for living in)'의 완벽한 실현체. 르 코르뷔지에가 제창한 '근대 건축의 5원칙'이 타협 없이 온전히 구현된 모더니즘의 성지입니다. 1층의 자동차 회전 반경에 맞춘 곡면 필로티와 내부 램프(경사로)를 통한 건축적 산책(Promenade Architecturale)이 백미입니다.",
        features: [
            "근대 건축 5원칙: 필로티, 옥상정원, 자유로운 평면, 수평 띠창, 자유로운 입면",
            "지상에서 옥상정원까지 연속적으로 이어지는 드라마틱한 내부 경사로(Ramp)",
            "장식을 철저히 배제하고 빛과 볼륨의 비례미를 극대화한 백색 순수주의(Purism)"
        ],
        thumb: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
        images: [
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
        ]
    },
    {
        id: 3,
        type: "work",
        category: "work",
        title: "시그램 빌딩 (Seagram Building)",
        subtitle: "Mies van der Rohe & Philip Johnson, 1958",
        year: "1958년 완공",
        meta1_label: "설계자",
        meta1_val: "미스 반 데어 로에 (Mies van der Rohe) & 필립 존슨",
        meta2_label: "대지위치",
        meta2_val: "미국 뉴욕 맨해튼 파크 애비뉴 (Park Ave)",
        meta3_label: "구조 및 재료",
        meta3_val: "철골 라멘 구조, 청동(Bronze) 멀리언 I-Beam, 앰버 틴티드 글라스",
        concept: "'Less is More' 철학의 위대한 구현. 맨해튼에서 가장 비싼 토지였음에도 건물을 도로 경계선에서 27m 후퇴시켜 시민들에게 열린 전면 공공 광장(Plaza)을 선물했습니다. 외부로 노출된 브론즈 I-Beam 멀리언을 통해 현대 철골 구조의 순수한 비례미와 질서를 정직하게 시각화했습니다.",
        features: [
            "도심 가로에 숨통을 틔워준 획기적인 공개 공지(Public Plaza) 계획",
            "청동 합금과 유리 커튼월을 결합한 격조 높은 비례와 디테일",
            "현대 상업용 고층 오피스 빌딩의 불멸의 원형(Archetype) 정립"
        ],
        thumb: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80",
        images: [
            "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1519999482648-25049ddd37b1?auto=format&fit=crop&w=1200&q=80"
        ]
    },
    {
        id: 4,
        type: "work",
        category: "work",
        title: "롱샹 성당 (Notre-Dame du Haut, Ronchamp)",
        subtitle: "Le Corbusier, 1955",
        year: "1955년 완공",
        meta1_label: "설계자",
        meta1_val: "르 코르뷔지에 (Le Corbusier)",
        meta2_label: "대지위치",
        meta2_val: "프랑스 오트손 롱샹 (Ronchamp)",
        meta3_label: "구조 및 재료",
        meta3_val: "비정형 철근콘크리트 쉘 지붕, 잔해 재활용 혼합 석조벽, 스테인드글라스",
        concept: "초기 기계미학에서 벗어나 자연과 영성을 담아낸 조각적 건축의 최고 걸작. 게의 등껍질에서 영감을 얻은 육중한 곡면 지붕이 벽면에서 살짝 떠 있는 슬릿(틈새)을 통해 빛을 실내로 쏟아붓습니다. 남측 벽면의 깊고 불규칙한 개구부들은 빛을 굴절시켜 형언할 수 없는 성스러운 침묵을 만들어냅니다.",
        features: [
            "조각 예술과 건축의 경계를 허문 유기적 콘크리트 곡선 매스",
            "두터운 벽면을 관통하는 비대칭 개구부와 다채로운 색채의 스테인드글라스",
            "지붕과 벽체 사이의 얇은 틈으로 유입되는 천상의 빛의 띠"
        ],
        thumb: "https://images.unsplash.com/photo-1541888946425-d0fbb186c5f3?auto=format&fit=crop&w=1000&q=80",
        images: [
            "https://images.unsplash.com/photo-1541888946425-d0fbb186c5f3?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
        ]
    },
    {
        id: 5,
        type: "work",
        category: "work",
        title: "시드니 오페라 하우스 (Sydney Opera House)",
        subtitle: "Jørn Utzon, 1973",
        year: "1973년 완공",
        meta1_label: "설계자",
        meta1_val: "이외른 우트손 (Jørn Utzon)",
        meta2_label: "대지위치",
        meta2_val: "호주 시드니 항구 베넬롱 포인트",
        meta3_label: "구조 및 재료",
        meta3_val: "프리캐스트 콘크리트 구면 리브 쉘(Precast Ribbed Shells), 백색 유광/무광 세라믹 타일",
        concept: "항구의 돛단배와 조개껍질에서 모티브를 얻은 20세기 조형 건축의 전설. 초기 시공 불가능으로 여겨졌던 비정형 곡면을 '동일한 반경의 단일 구체(Sphere)에서 분할하는 기하학적 해법'을 찾아내며 구조 공학의 새로운 장을 열었습니다. 거대한 화강석 기단 위에 떠 있는 조각품과 같습니다.",
        features: [
            "하나의 구(Sphere) 표면에서 분할해낸 천재적인 구면 기하학 쉘 구조",
            "100만 장 이상의 스웨덴산 세라믹 타일이 빛의 각도에 따라 반사하는 은은한 광택",
            "도시 랜드마크이자 유네스코 세계문화유산으로 지정된 국가적 상징물"
        ],
        thumb: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1000&q=80",
        images: [
            "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1200&q=80"
        ]
    },
    {
        id: 6,
        type: "work",
        category: "work",
        title: "구겐하임 미술관 빌바오 (Guggenheim Museum Bilbao)",
        subtitle: "Frank Gehry, 1997",
        year: "1997년 완공",
        meta1_label: "설계자",
        meta1_val: "프랭크 게리 (Frank Gehry)",
        meta2_label: "대지위치",
        meta2_val: "스페인 바스크 자치주 빌바오 네르비온 강변",
        meta3_label: "구조 및 재료",
        meta3_val: "3D 입체 강철 트러스, 33,000장의 티타늄 외장 패널, 스페인산 석회암, 유리",
        concept: "해체주의(Deconstructivism)와 디지털 패러메트릭 기술이 도시를 구원한 결정적 사례. 쇠락하던 철강 도시 빌바오에 거대한 은빛 물고기와 춤추는 조각을 형상화한 미술관을 세워 연간 수백만 명의 관광객을 끌어들이는 '빌바오 효과(Bilbao Effect)'라는 도시재생 신조어를 탄생시켰습니다.",
        features: [
            "항공우주 설계 소프트웨어 CATIA를 건축에 본격 도입한 3차원 자유곡면",
            "두께 0.38mm의 얇은 티타늄 패널이 날씨와 햇빛에 따라 금빛과 은빛으로 변화",
            "직교 그리드를 전면 해체하고 유동적인 공간 경험을 극대화한 메가 아트리움"
        ],
        thumb: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=80",
        images: [
            "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80"
        ]
    },
    {
        id: 7,
        type: "work",
        category: "work",
        title: "빛의 교회 (Church of the Light)",
        subtitle: "Tadao Ando, 1989",
        year: "1989년 완공",
        meta1_label: "설계자",
        meta1_val: "안도 다다오 (Tadao Ando)",
        meta2_label: "대지위치",
        meta2_val: "일본 오사카부 이바라키시",
        meta3_label: "구조 및 재료",
        meta3_val: "고밀도 현장타설 노출 콘크리트, 삼나무 플로어, 유리 슬릿",
        concept: "극도의 미니멀리즘과 자연 요소의 신성한 만남. 사방이 차단된 순수한 콘크리트 직육면체 공간 안에서, 제단 뒤쪽 벽면을 가로지르는 십자형 슬릿 개구부를 통해 강렬한 자연광이 쏟아져 들어옵니다. 장식과 군더더기를 모두 걷어내고 오직 어둠과 빛의 대비만으로 종교적 숭고미를 창출했습니다.",
        features: [
            "정면 콘크리트 벽을 대담하게 절개한 십자형 빛의 개구부",
            "비단처럼 매끄러운 폼타이 구멍의 노출 콘크리트 마감 미학",
            "저예산의 한계를 극복하고 본질적 공간의 힘으로 승부한 현대 건축의 교과서"
        ],
        thumb: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=1000&q=80",
        images: [
            "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80"
        ]
    },
    {
        id: 8,
        type: "work",
        category: "work",
        title: "퐁피두 센터 (Centre Georges Pompidou)",
        subtitle: "Renzo Piano & Richard Rogers, 1977",
        year: "1977년 완공",
        meta1_label: "설계자",
        meta1_val: "렌조 피아노 (Renzo Piano) & 리차드 로저스 (Richard Rogers)",
        meta2_label: "대지위치",
        meta2_val: "프랑스 파리 보부르 (Beaubourg)",
        meta3_label: "구조 및 재료",
        meta3_val: "노출 철골 게르버렛(Gerberette) 트러스, 컬러 코딩된 외벽 설비 배관, 유리",
        concept: "하이테크 건축(High-Tech Architecture)의 기념비적 탄생. 건물의 뼈대인 철골 구조와 엘리베이터, 공조 배관 등 내부 설비를 모두 외벽 밖으로 노출시키는 전위적 역발상을 실현했습니다. 그 결과 실내에는 기둥 하나 없는 100% 개방형 가변 공간을 확보하여 현대 복합 문화센터의 혁신을 이끌었습니다.",
        features: [
            "기능별 컬러 코딩: 파랑(공조/환기), 노랑(전기), 초록(급배수), 빨강(승강기 및 이동)",
            "전면 투명 튜브 에스컬레이터를 타고 파리 도심 파노라마를 조망하는 공공 산책로",
            "박물관의 권위주의를 탈피하고 시민 누구나 모여드는 야외 광장과의 완벽한 결합"
        ],
        thumb: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80",
        images: [
            "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=80"
        ]
    },
    {
        id: 9,
        type: "work",
        category: "work",
        title: "동대문디자인플라자 (DDP)",
        subtitle: "Zaha Hadid, 2014",
        year: "2014년 완공",
        meta1_label: "설계자",
        meta1_val: "자하 하디드 (Zaha Hadid)",
        meta2_label: "대지위치",
        meta2_val: "대한민국 서울특별시 중구 동대문",
        meta3_label: "구조 및 재료",
        meta3_val: "스페이스 프레임 메가트러스, 45,133장의 서로 다른 3D 곡면 알루미늄 패널",
        concept: "'환유의 풍경(Metonymic Landscape)'. 서울 성곽의 역사와 동대문의 역동적인 24시간 에너지를 대지와 건물이 매끄럽게 연결되는 유동적 곡면으로 녹여냈습니다. 평면과 입면, 지붕의 경계가 사라진 채 끝없이 흐르는 곡면을 세계 최대 규모의 3차원 비정형 BIM 엔지니어링으로 현실화했습니다.",
        features: [
            "45,133장의 각기 다른 곡률을 지닌 알루미늄 외장 패널과 타공 조명 연출",
            "기둥 없는 초대형 캔틸레버 공간과 내부 나선형 548m 디자인둘레길",
            "한국 전통 건축의 유연한 지형 순응성을 최첨단 디지털 패러메트릭으로 재해석"
        ],
        thumb: "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=1000&q=80",
        images: [
            "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=1200&q=80"
        ]
    },
    {
        id: 10,
        type: "work",
        category: "work",
        title: "루브르 피라미드 (Louvre Pyramid)",
        subtitle: "I. M. Pei, 1989",
        year: "1989년 완공",
        meta1_label: "설계자",
        meta1_val: "I. M. 페이 (I. M. Pei)",
        meta2_label: "대지위치",
        meta2_val: "프랑스 파리 루브르 박물관 나폴레옹 안뜰 (Cour Napoléon)",
        meta3_label: "구조 및 재료",
        meta3_val: "초순도 투명 유리(Saint-Gobain), 고장력 스테인리스 스틸 와이어 케이블 트러스",
        concept: "역사와 미래의 가장 우아한 조우. 육중한 르네상스 석조 궁전으로 둘러싸인 중정 한복판에 기하학적으로 완벽하고 투명한 유리 피라미드를 삽입했습니다. 지상에서는 궁전의 고전미를 가리지 않으면서, 지하로 내려가면 풍부한 천연 자연광을 쏟아부어 어둡고 복잡했던 관람객 동선을 일거에 해결했습니다.",
        features: [
            "603장의 마름모형 및 70장의 삼각형 초투명 백색 유리 패널 정밀 결합",
            "항공기 수준의 미세한 스틸 와이어 케이블로 지지되는 극도의 경량 구조",
            "파리의 보수적 논쟁을 딛고 시대의 상징으로 자리 잡은 현대 공공 건축의 금자탑"
        ],
        thumb: "https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&w=1000&q=80",
        images: [
            "https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80"
        ]
    },

    // ----------------------------------------------------
    // [Category 2] 위대한 거장 건축가 10인 (Master Architects 10)
    // ----------------------------------------------------
    {
        id: 11,
        type: "architect",
        category: "architect",
        title: "르 코르뷔지에 (Le Corbusier)",
        subtitle: "1887 - 1965 (스위스 / 프랑스)",
        year: "1887 - 1965",
        meta1_label: "출신 및 활동국",
        meta1_val: "스위스 출생, 프랑스 활동",
        meta2_label: "대표 건축 사조",
        meta2_val: "근대 모더니즘, 순수주의 (Purism), 브루탈리즘",
        meta3_label: "불멸의 대표작",
        meta3_val: "빌라 사보아, 롱샹 성당, 위니테 다비타시옹, 찬디가르 도시계획",
        concept: "'모더니즘의 아버지'. 두꺼운 석조 내력벽에 갇혀 있던 인류의 주거를 철근콘크리트 기둥(도미노 시스템)으로 해방시키고, '근대 건축의 5원칙'과 인체 비례 황금비 척도인 '모듈러(Modulor)'를 정립했습니다. 집을 단순한 건물이 아닌 인간의 합리적 삶을 위한 기계로 정의하여 20세기 도시와 건축의 패러다임을 바꿨습니다.",
        features: [
            "철근콘크리트 도미노(Dom-ino) 시스템 및 근대 건축의 5원칙 확립",
            "인체 척도와 황금비를 융합한 비례 시스템 모듈러(Modulor) 창안",
            "집합 주택의 원형인 '위니테 다비타시옹'을 통해 현대 아파트 주거 문화 개척"
        ],
        thumb: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80",
        images: [
            "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
        ]
    },
    {
        id: 12,
        type: "architect",
        category: "architect",
        title: "미스 반 데어 로에 (Mies van der Rohe)",
        subtitle: "1886 - 1969 (독일 / 미국)",
        year: "1886 - 1969",
        meta1_label: "출신 및 활동국",
        meta1_val: "독일 출생 (바우하우스 마지막 교장), 미국 망명 활동",
        meta2_label: "대표 건축 사조",
        meta2_val: "국제주의 양식 (International Style), 미니멀리즘",
        meta3_label: "불멸의 대표작",
        meta3_val: "바르셀로나 파빌리온, 판스워스 하우스, 시그램 빌딩, 크라운 홀",
        concept: "\"Less is more (적을수록 풍요롭다)\", \"God is in the details (신은 디테일에 있다)\". 불필요한 장식을 완전히 거세하고, 공업화된 철골과 유리의 순수한 구조미를 극한까지 끌어올렸습니다. 기능에 구애받지 않고 무엇이든 담아낼 수 있는 '유니버설 스페이스(Universal Space)'를 창시하여 오늘날 전 세계 고층 도시 풍경을 빚어냈습니다.",
        features: [
            "철과 유리를 통한 구조적 순수성과 비례미의 절대적 기준 제시",
            "자연과 실내의 시각적 경계를 완전히 지워버린 투명 유리 파사드",
            "바르셀로나 체어, 브루노 체어 등 건축과 완벽히 호흡하는 가구 디자인 명작 탄생"
        ],
        thumb: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80",
        images: [
            "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
        ]
    },
    {
        id: 13,
        type: "architect",
        category: "architect",
        title: "프랭크 로이드 라이트 (Frank Lloyd Wright)",
        subtitle: "1867 - 1959 (미국)",
        year: "1867 - 1959",
        meta1_label: "출신 및 활동국",
        meta1_val: "미국 위스콘신주 출생",
        meta2_label: "대표 건축 사조",
        meta2_val: "유기적 건축 (Organic Architecture), 프레리 양식 (Prairie School)",
        meta3_label: "불멸의 대표작",
        meta3_val: "낙수장 (Fallingwater), 구겐하임 미술관(뉴욕), 로비 하우스, 탈리에신",
        concept: "미국 건축의 독보적인 자존심이자 유기적 건축의 창시자. 건물은 대지의 자연환경에서 자라난 한 그루의 나무처럼 유기적인 통일성을 가져야 한다고 역설했습니다. 유럽식 상자형 방 구분을 파괴하고 거실과 식당, 정원이 하나로 흐르는 개방형 평면(Open Plan)을 현대 주택의 표준으로 정립했습니다.",
        features: [
            "자연 지형과 암반, 수목을 존중하며 일체화되는 유기적 공간 구성",
            "수평선을 강조한 캔틸레버 처마와 지붕이 주는 아늑한 인간 척도",
            "뉴욕 구겐하임 미술관의 나선형 램프(Spiral Ramp)를 통한 공간 혁신"
        ],
        thumb: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80",
        images: [
            "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
        ]
    },
    {
        id: 14,
        type: "architect",
        category: "architect",
        title: "안도 다다오 (Tadao Ando)",
        subtitle: "1941 - 현재 (일본, 1995 프리츠커상)",
        year: "1941 - 현재",
        meta1_label: "출신 및 수상",
        meta1_val: "일본 오사카 출생, 1995년 프리츠커 건축상 수상",
        meta2_label: "대표 건축 사조",
        meta2_val: "지역주의 모더니즘, 감성적 미니멀리즘",
        meta3_label: "불멸의 대표작",
        meta3_val: "빛의 교회, 물의 교회, 록코 집합주택, 나오시마 지중미술관, 뮤지엄 산",
        concept: "프로 권투선수 출신의 독학 건축가이자 빛과 노출 콘크리트의 시인. 차갑고 인공적인 재료로 여겨지던 콘크리트를 실크처럼 매끄러운 감성의 매개체로 변모시켰습니다. 순수한 기하학 벽체 속에 물, 바람, 빛이라는 자연 요소를 가두고 비워내어, 동양적 선(禪) 사상과 명상의 공간을 건축으로 구현했습니다.",
        features: [
            "거푸집과 콘크리트 타설의 극한 장인정신이 깃든 시그니처 노출 콘크리트",
            "빛과 그림자의 극적인 대비를 이용한 현상학적 공간 연출",
            "건물을 지표면 아래로 묻어 자연 경관을 훼손하지 않는 지중(地中) 건축 철학"
        ],
        thumb: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=1000&q=80",
        images: [
            "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80"
        ]
    },
    {
        id: 15,
        type: "architect",
        category: "architect",
        title: "자하 하디드 (Zaha Hadid)",
        subtitle: "1950 - 2016 (이라크 / 영국, 2004 프리츠커상)",
        year: "1950 - 2016",
        meta1_label: "출신 및 수상",
        meta1_val: "이라크 바그다드 출생, 2004년 여성 최초 프리츠커상 수상",
        meta2_label: "대표 건축 사조",
        meta2_val: "해체주의 (Deconstructivism), 파라메트릭 디자인 (Parametricism)",
        meta3_label: "불멸의 대표작",
        meta3_val: "동대문디자인플라자(DDP), 헤이다르 알리예프 센터, 광저우 대극원, 비트라 소방서",
        concept: "\"360개의 각도가 있는데 왜 꼭 90도 하나만 고집해야 하는가?\" 건축계의 고정관념이었던 직교 체계와 중력의 시각적 한계를 산산이 부순 '곡선의 여왕'. 초기에는 지어질 수 없는 도면만 그리는 건축가로 불렸으나, 최첨단 3D 알고리즘과 컴퓨터 구조 공학을 결합하여 환상적인 유선형 미래 도시를 실현했습니다.",
        features: [
            "지형과 건물이 끊김 없이 이어지는 연속적 위상기하학(Topology) 공간",
            "파라메트릭 알고리즘을 이용한 세계 최대 규모의 비정형 곡면 건축화",
            "남성 중심의 보수적 건축계에서 유리천장을 깨뜨린 선구자적 리더십"
        ],
        thumb: "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=1000&q=80",
        images: [
            "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80"
        ]
    },
    {
        id: 16,
        type: "architect",
        category: "architect",
        title: "루이스 칸 (Louis I. Kahn)",
        subtitle: "1901 - 1974 (미국)",
        year: "1901 - 1974",
        meta1_label: "출신 및 활동국",
        meta1_val: "에스토니아 출생, 미국 펜실베이니아대 교수 및 활동",
        meta2_label: "대표 건축 사조",
        meta2_val: "기념비적 모더니즘, 구조적 시학, 브루탈리즘",
        meta3_label: "불멸의 대표작",
        meta3_val: "솔크 연구소 (Salk Institute), 킴벨 미술관, 방글라데시 국회의사당, 예일대 아트갤러리",
        concept: "\"당신이 벽돌에게 '무엇이 되고 싶니?'라고 묻는다면 벽돌은 '아치가 되고 싶어요'라고 답할 것이다.\" 재료 본연의 의지와 빛의 근원을 탐구한 침묵과 빛의 건축가. 기능 설비 공간인 '서번트 공간(Servant Space)'과 주 활동 공간인 '서브드 공간(Served Space)'을 명쾌하게 분리하고, 고대 로마 신전 같은 영원한 시간성을 모더니즘에 부여했습니다.",
        features: [
            "벽돌, 트래버틴, 거친 콘크리트의 본질적 물성과 정직한 구조 표현",
            "태평양을 향해 비워진 솔크 연구소 중정 광장의 압도적인 영적 공간감",
            "킴벨 미술관의 사이클로이드 볼트(Cycloid Vault)를 통한 환상적인 천창 산란광"
        ],
        thumb: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80",
        images: [
            "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1541888946425-d0fbb186c5f3?auto=format&fit=crop&w=1200&q=80"
        ]
    },
    {
        id: 17,
        type: "architect",
        category: "architect",
        title: "알바 알토 (Alvar Aalto)",
        subtitle: "1898 - 1976 (핀란드)",
        year: "1898 - 1976",
        meta1_label: "출신 및 활동국",
        meta1_val: "핀란드 쿠오르타네 출생",
        meta2_label: "대표 건축 사조",
        meta2_val: "북유럽 유기적 모더니즘, 휴머니즘 (Humanism)",
        meta3_label: "불멸의 대표작",
        meta3_val: "파이미오 결핵요양원, 비푸리 도서관, 빌라 마이레아, 핀란디아 홀",
        concept: "차가운 기계주의 모더니즘에 인간의 온기와 북유럽의 숲을 불어넣은 거장. 자작나무 곡면 합판, 적벽돌, 직사광을 부드럽게 걸러내는 원형 천창 등 사람의 신체 접촉감과 심리적 치유를 우선시한 휴머니즘 건축을 개척했습니다. 건축뿐 아니라 아르텍(Artek) 가구와 화병 디자인까지 총체적 예술(Gesamtkunstwerk)을 완성했습니다.",
        features: [
            "핀란드 자연환경에서 영감을 얻은 유려한 자유곡선과 따뜻한 목재의 조화",
            "비푸리 도서관의 57개 원형 천창이 만들어내는 눈부심 없는 부드러운 독서광",
            "환자의 심리적 안정과 동선을 최우선으로 배려한 파이미오 요양원의 인체공학적 설계"
        ],
        thumb: "https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=1000&q=80",
        images: [
            "https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
        ]
    },
    {
        id: 18,
        type: "architect",
        category: "architect",
        title: "프랭크 게리 (Frank Gehry)",
        subtitle: "1929 - 현재 (캐나다 / 미국, 1989 프리츠커상)",
        year: "1929 - 현재",
        meta1_label: "출신 및 수상",
        meta1_val: "캐나다 토론토 출생, 미국 활동, 1989년 프리츠커상 수상",
        meta2_label: "대표 건축 사조",
        meta2_val: "해체주의 (Deconstructivism), 조각적 건축",
        meta3_label: "불멸의 대표작",
        meta3_val: "구겐하임 미술관 빌바오, 월트 디즈니 콘서트홀, 루이비통 재단 미술관, 게리 레지던스",
        concept: "건축을 3차원의 살아 숨 쉬는 조각 예술로 승화시킨 반역의 거장. 합판, 철망, 주름진 양철판 등 일상의 거친 재료를 콜라주하는 파격으로 시작하여, 티타늄 외피가 은빛 파도처럼 춤추는 기념비적 작품들을 선보였습니다. 전통적인 건축 도면의 한계를 넘어 디지털 3D 모델링 제작 방식을 세계 최초로 산업화했습니다.",
        features: [
            "정형화된 건축 상자를 산산이 해체하고 재구성한 자유분방한 조형미",
            "빛의 방향과 계절에 따라 금빛과 은빛으로 요동치는 금속 외피의 마술",
            "디지털 항공우주 엔지니어링 소프트웨어를 건축 시공과 직결시킨 선구안"
        ],
        thumb: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=80",
        images: [
            "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80"
        ]
    },
    {
        id: 19,
        type: "architect",
        category: "architect",
        title: "렌조 피아노 (Renzo Piano)",
        subtitle: "1937 - 현재 (이탈리아, 1998 프리츠커상)",
        year: "1937 - 현재",
        meta1_label: "출신 및 수상",
        meta1_val: "이탈리아 제노바 출생, 1998년 프리츠커 건축상 수상",
        meta2_label: "대표 건축 사조",
        meta2_val: "하이테크 건축, 환경 순응형 테크놀로지",
        meta3_label: "불멸의 대표작",
        meta3_val: "퐁피두 센터, 런던 더 샤드 (The Shard), 뉴욕타임스 빌딩, 티바우 문화센터",
        concept: "\"건축은 기술과 시(Poetry)가 정교하게 맞물리는 장인정신이다.\" 건설업 집안에서 태어나 재료의 물성과 접합 디테일에 대한 깊은 이해를 바탕으로 첨단 엔지니어링을 인간적 서정성으로 승화시켰습니다. 빛, 바람, 음향, 공기역학 등 자연의 물리 법칙을 가장 정밀한 기계적 디테일로 해석하여 친환경 건축의 모범을 제시합니다.",
        features: [
            "부재 하나하나를 시계 태엽처럼 정밀하게 가공 결합하는 이탈리아 장인 디테일",
            "자연 채광과 공기 순환을 자동 제어하는 지능형 이중 외피(Double-skin) 시스템",
            "퐁피두 센터의 파격부터 티바우 문화센터의 토착 전통과 하이테크의 융합까지 폭넓은 스펙트럼"
        ],
        thumb: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80",
        images: [
            "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=80"
        ]
    },
    {
        id: 20,
        type: "architect",
        category: "architect",
        title: "김수근 (Kim Swoo-geun)",
        subtitle: "1931 - 1986 (대한민국)",
        year: "1931 - 1986",
        meta1_label: "출신 및 활동국",
        meta1_val: "대한민국 함경북도 청진 출생, 서울대/도쿄대 수학, 공간(SPACE)그룹 창립",
        meta2_label: "대표 건축 사조",
        meta2_val: "한국 현대건축의 여명기, 공간주의, 한국적 조형 미학",
        meta3_label: "불멸의 대표작",
        meta3_val: "공간사옥(현 아라리오뮤지엄), 서울 올림픽주경기장, 자유센터, 마산 양덕성당, 국립청주박물관",
        concept: "\"건축은 빛과 벽돌이 빚어내는 궁극적 공간(Ultimate Space)이다.\" 한국 근현대 건축의 기틀을 다진 거목. 서구의 브루탈리즘과 모더니즘 콘크리트 기술을 주체적으로 소화한 후, 만년에는 검붉은 전돌(벽돌)을 매개로 한국 전통 한옥의 마당과 골목길, 다채로운 스킵플로어 공간의 '켜(Layers)'를 현대 건축에 성공적으로 정착시켰습니다.",
        features: [
            "담쟁이덩굴과 검은 벽돌이 시간의 두께를 간직한 한국 최고의 걸작 '공간사옥'",
            "좁고 긴 계단과 낮고 아늑한 천장고 등 인간적 스케일의 입체적 미로 동선",
            "월간 <공간(SPACE)>지 발행을 통해 한국 문화예술 르네상스를 이끈 문화 기획자"
        ],
        thumb: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1000&q=80",
        images: [
            "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=1200&q=80"
        ]
    }
];

// --- 1. Archive Cards Dynamic Render & Filter Logic ---
function renderArchiveCards() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    grid.innerHTML = archiveData.map(item => {
        const isWork = item.type === 'work';
        const tagIcon = isWork ? '🏛️ ARCHITECTURE' : '👤 MASTER ARCHITECT';
        const tagClass = isWork ? 'work-tag' : 'arch-tag';

        return `
            <article class="project-card" data-category="${item.category}" onclick="openProjectModal(${item.id})">
                <div class="project-thumb">
                    <img src="${item.thumb}" alt="${item.title}" loading="lazy">
                    <div class="project-overlay">
                        <span>심층 건축 연구 & 분석 보기 ↗</span>
                    </div>
                    <span class="card-badge ${tagClass}">${tagIcon}</span>
                </div>
                <div class="project-info">
                    <div class="project-meta">
                        <span class="project-cat">${item.year}</span>
                        <span class="project-year">${item.meta1_val ? item.meta1_val.split('(')[0] : ''}</span>
                    </div>
                    <h3 class="project-name">${item.title}</h3>
                    <p class="project-summary">${item.concept.substring(0, 75)}...</p>
                </div>
            </article>
        `;
    }).join('');

    initFilterEvents();
}

function initFilterEvents() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            document.querySelectorAll('.project-card').forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        };
    });
}

// --- 2. Project Modal Logic (Works & Architects Optimized) ---
function openProjectModal(id) {
    const item = archiveData.find(p => p.id === id);
    if (!item) return;

    const modalBody = document.getElementById('modal-content-body');
    const isWork = item.type === 'work';
    const typeBadge = isWork ? '🏛️ ICONIC ARCHITECTURAL WORK (명작 건축물 10선)' : '👤 MASTER ARCHITECT (위대한 거장 건축가 10인)';

    modalBody.innerHTML = `
        <div style="margin-bottom: 1.5rem;">
            <span style="color: var(--accent); font-size: 0.9rem; font-weight: 700; letter-spacing: 1px;">${typeBadge}</span>
            <h2 style="font-family: var(--font-heading); font-size: 2.1rem; margin: 0.5rem 0 0.2rem 0; color: #fff;">${item.title}</h2>
            <p style="color: var(--text-muted); font-size: 1rem;">${item.subtitle}</p>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem; background: rgba(20, 24, 31, 0.8); padding: 1.2rem; border-radius: var(--radius-sm); border: 1px solid var(--border);">
            <div><strong style="color: var(--accent);">${item.meta1_label}:</strong> <span style="color: var(--text-primary); margin-left: 0.4rem;">${item.meta1_val}</span></div>
            <div><strong style="color: var(--accent);">${item.meta2_label}:</strong> <span style="color: var(--text-primary); margin-left: 0.4rem;">${item.meta2_val}</span></div>
            <div style="grid-column: span 2;"><strong style="color: var(--accent);">${item.meta3_label}:</strong> <span style="color: var(--text-primary); margin-left: 0.4rem;">${item.meta3_val}</span></div>
        </div>

        <div style="margin-bottom: 1.8rem;">
            <h4 style="margin-bottom: 0.6rem; color: var(--accent); font-size: 1.15rem; display: flex; align-items: center; gap: 0.5rem;">
                <span>💡</span> ${isWork ? '핵심 설계 철학 및 개념 (Design Statement)' : '건축적 철학 및 시대적 의의'}
            </h4>
            <p style="color: #d1d5db; line-height: 1.85; font-size: 1.02rem;">${item.concept}</p>
        </div>

        <div style="margin-bottom: 2rem; background: rgba(94, 234, 212, 0.04); border-left: 4px solid var(--accent); padding: 1.2rem 1.4rem; border-radius: 0 var(--radius-sm) var(--radius-sm) 0;">
            <h4 style="margin-bottom: 0.8rem; color: var(--accent); font-size: 1.05rem;">
                📌 ${isWork ? '주요 건축적 특징 및 구조 분석' : '핵심 건축 이론 및 역사적 기여'}
            </h4>
            <ul style="margin: 0; padding-left: 1.2rem; color: var(--text-secondary); line-height: 1.85;">
                ${item.features.map(f => `<li style="margin-bottom: 0.4rem;"><strong style="color: #fff;">${f.split(':')[0]}</strong>${f.includes(':') ? ':' + f.substring(f.indexOf(':') + 1) : ''}</li>`).join('')}
            </ul>
        </div>

        <div style="display: flex; flex-direction: column; gap: 1.2rem;">
            <h4 style="margin-bottom: 0.2rem; color: var(--accent);">📷 주요 현장 사진 및 아카이브 이미지</h4>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                ${item.images.map(img => `<img src="${img}" style="width: 100%; height: 260px; object-fit: cover; border-radius: 8px; border: 1px solid var(--border);" loading="lazy">`).join('')}
            </div>
        </div>
        
        <div style="margin-top: 2rem; display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 1.2rem;">
            <span style="font-size: 0.85rem; color: var(--text-muted);">신구대학교 건축학과 진기왕 기말 연구 아카이브</span>
            <button class="btn-primary" onclick="closeProjectModal()" style="cursor: pointer; padding: 0.6rem 1.4rem;">창 닫기</button>
        </div>
    `;

    document.getElementById('project-modal').classList.add('show');
}

function closeProjectModal(e) {
    if (!e || e.target.id === 'project-modal' || e.target.classList.contains('btn-close') || e.target.tagName === 'BUTTON') {
        document.getElementById('project-modal').classList.remove('show');
    }
}

// --- 3. Three.js Interactive 3D Massing Viewer (13주차 MCP 연계 데모) ---
let scene, camera, renderer, controls, massGroup;
let isWireframe = false;
let isRotating = false;

function initThreeViewer() {
    const container = document.getElementById('three-canvas-wrap');
    if (!container) return;

    // Scene & Camera
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0c10);

    camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(25, 20, 30);

    // Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // OrbitControls
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 - 0.02; // Don't go below ground

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(20, 40, 20);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const dirLight2 = new THREE.DirectionalLight(0x38bdf8, 0.3);
    dirLight2.position.set(-20, 10, -20);
    scene.add(dirLight2);

    // Architectural Ground Grid
    const gridHelper = new THREE.GridHelper(50, 50, 0x5eead4, 0x222a35);
    gridHelper.position.y = -0.01;
    scene.add(gridHelper);

    // Create Architectural Conceptual Masses (Simulation of Blender glTF export)
    massGroup = new THREE.Group();

    const clayMaterial = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        roughness: 0.3,
        metalness: 0.1
    });

    const glassMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x5eead4,
        transparent: true,
        opacity: 0.45,
        roughness: 0.1,
        transmission: 0.6
    });

    // Mass 1: Main Podium
    const podium = new THREE.Mesh(new THREE.BoxGeometry(16, 3, 12), clayMaterial);
    podium.position.set(0, 1.5, 0);
    podium.castShadow = true;
    podium.receiveShadow = true;
    podium.name = 'podium';
    massGroup.add(podium);

    // Mass 2: Tower Block (Cantilever)
    const tower = new THREE.Mesh(new THREE.BoxGeometry(8, 10, 8), clayMaterial);
    tower.position.set(-2, 8, 1);
    tower.castShadow = true;
    tower.name = 'tower';
    massGroup.add(tower);

    // Mass 3: Glass Atrium / Void Connector
    const atrium = new THREE.Mesh(new THREE.BoxGeometry(6, 7, 7), glassMaterial);
    atrium.position.set(4, 5, -1);
    atrium.name = 'atrium';
    massGroup.add(atrium);

    // Mass 4: Floating Roof Canopy
    const roof = new THREE.Mesh(new THREE.BoxGeometry(18, 0.4, 14), clayMaterial);
    roof.position.set(0, 13.2, 0);
    roof.name = 'roof';
    massGroup.add(roof);

    scene.add(massGroup);

    // Resize Handler
    window.addEventListener('resize', () => {
        if (!container) return;
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });

    // Animate Loop
    function animate() {
        requestAnimationFrame(animate);
        if (isRotating && massGroup) {
            massGroup.rotation.y += 0.005;
        }
        controls.update();
        renderer.render(scene, camera);
    }
    animate();

    // Button Events
    document.getElementById('btn-mode-wire').addEventListener('click', function() {
        isWireframe = !isWireframe;
        this.classList.toggle('active', isWireframe);
        massGroup.children.forEach(mesh => {
            mesh.material.wireframe = isWireframe;
        });
    });

    document.getElementById('btn-mode-rotate').addEventListener('click', function() {
        isRotating = !isRotating;
        this.classList.toggle('active', isRotating);
        this.innerText = isRotating ? 'Auto Rotate OFF' : 'Auto Rotate ON';
    });

    document.getElementById('btn-mode-reset').addEventListener('click', function() {
        camera.position.set(25, 20, 30);
        controls.target.set(0, 5, 0);
        if (massGroup) massGroup.rotation.y = 0;
        resetMassHighlight();
    });

    // Check if user has a custom gltf/glb file in models/ folder
    loadStaticGltfIfExists('models/building.glb');
}

// 4-1. GLTF / GLB Loader Logic
const gltfLoader = new THREE.GLTFLoader();

function loadStaticGltfIfExists(modelUrl) {
    gltfLoader.load(
        modelUrl,
        function (gltf) {
            console.log('Custom GLTF model loaded successfully:', modelUrl);
            applyLoadedModel(gltf.scene, '사용자 로컬 3D 모델 (building.glb)');
        },
        undefined,
        function (error) {
            // File doesn't exist yet, smoothly fallback to default conceptual mass
            console.log('No local models/building.glb found. Using procedural mass.');
        }
    );
}

function handleModelUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const fileUrl = URL.createObjectURL(file);
    gltfLoader.load(
        fileUrl,
        function (gltf) {
            applyLoadedModel(gltf.scene, file.name);
            URL.revokeObjectURL(fileUrl);
        },
        function (xhr) {
            document.getElementById('anno-title').innerText = `3D 모델 로딩 중... (${Math.round((xhr.loaded / xhr.total) * 100)}%)`;
        },
        function (err) {
            console.error('GLTF Load Error:', err);
            alert('.glb 또는 .gltf 모델을 파싱하는 중 오류가 발생했습니다. 올바른 3D 파일인지 확인해주세요.');
        }
    );
}

function applyLoadedModel(modelScene, modelName) {
    if (massGroup) {
        scene.remove(massGroup);
    }

    // Auto-center and normalize scale for user model
    const box = new THREE.Box3().setFromObject(modelScene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    const maxDim = Math.max(size.x, size.y, size.z);
    const scale = maxDim > 0 ? (20 / maxDim) : 1;
    modelScene.scale.set(scale, scale, scale);

    // Center pivot
    modelScene.position.x = -center.x * scale;
    modelScene.position.y = -box.min.y * scale; // Sit on ground grid
    modelScene.position.z = -center.z * scale;

    massGroup = new THREE.Group();
    massGroup.add(modelScene);
    scene.add(massGroup);

    // Fit camera view
    camera.position.set(25, 20, 30);
    controls.target.set(0, 8, 0);

    document.getElementById('anno-title').innerText = `로드 완료: ${modelName}`;
    document.getElementById('anno-desc').innerText = `학생의 실제 3D 모델이 뷰어에 성공적으로 적용되었습니다. 마우스 드래그로 회전하거나 확대/축소하여 자유롭게 검토하세요.`;
}

// 3D Mass Highlight & Spatial Description
const partAnnotations = {
    podium: {
        title: "기단부 (Public Podium)",
        desc: "지상 1~2층에 위치하며 전면 보행 가로에 완전히 개방된 시민 커뮤니티 라운지 및 전시 홀입니다. 중량감 있는 석재 마감으로 도시 가로와 안정적인 접지면을 형성합니다."
    },
    tower: {
        title: "캔틸레버 매스 (Cantilever Tower)",
        desc: "하부 기단에서 4.5m 돌출된 캔틸레버 구조로 하부에 그늘진 진입 필로티를 형성하며, 상층부는 집중 연구 및 도서 열람실로 분리 배치하여 프라이버시를 확보했습니다."
    },
    atrium: {
        title: "유리 아트리움 (Light Void)",
        desc: "타워와 포디움을 관통하는 투명 유리 수직 코어로, 지하 선큰(Sunken) 공간까지 자연광을 굴절 투과시키고 공기의 부력 환기(Stack Effect)를 유도합니다."
    },
    roof: {
        title: "플로팅 캐노피 (Floating Roof Canopy)",
        desc: "수평성을 극대화한 경량 지붕으로 상부 일사열을 차단하고 옥상 테라스 정원에 조망형 쉼터를 제공합니다."
    }
};

function highlightPart(partName) {
    if (!massGroup) return;

    document.querySelectorAll('.part-btn').forEach(btn => btn.classList.remove('active'));
    event?.currentTarget?.classList.add('active');

    massGroup.children.forEach(mesh => {
        if (mesh.name === partName) {
            mesh.material = new THREE.MeshStandardMaterial({
                color: 0x5eead4,
                roughness: 0.2,
                metalness: 0.3,
                emissive: 0x134e4a,
                wireframe: isWireframe
            });
        } else {
            mesh.material = new THREE.MeshStandardMaterial({
                color: 0x475569,
                roughness: 0.6,
                transparent: true,
                opacity: 0.35,
                wireframe: isWireframe
            });
        }
    });

    const info = partAnnotations[partName];
    if (info) {
        document.getElementById('anno-title').innerText = info.title;
        document.getElementById('anno-desc').innerText = info.desc;
    }
}

function resetMassHighlight() {
    if (!massGroup) return;
    document.querySelectorAll('.part-btn').forEach(btn => btn.classList.remove('active'));

    const clayMaterial = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        roughness: 0.3,
        metalness: 0.1,
        wireframe: isWireframe
    });

    const glassMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x5eead4,
        transparent: true,
        opacity: 0.45,
        roughness: 0.1,
        transmission: 0.6,
        wireframe: isWireframe
    });

    massGroup.children.forEach(mesh => {
        mesh.material = (mesh.name === 'atrium') ? glassMaterial : clayMaterial;
    });

    document.getElementById('anno-title').innerText = "전체 매스 (Overall Massing)";
    document.getElementById('anno-desc').innerText = "포디움과 타워, 유리 보이드의 중첩을 통해 도심 공공성과 내부 프로그램의 프라이버시를 동시에 확보한 입체 배치 계획입니다.";
}

// --- 4. Audience-Tailored 30-Sec Briefing Logic ---
const briefingData = {
    concept: {
        tag: "FORM & SPATIAL CONCEPT",
        title: "보이드(Void)와 자연광을 매개로 한 도심 속 비움의 미학",
        bullets: [
            "밀도 높은 도심 속에서 채우기보다는 의도적으로 '비워낸 공간(침상형 중정)'을 중심축으로 설정했습니다.",
            "천창(Top-light)을 타고 내려오는 자연광이 시간에 따라 벽면에 투영되어 전시의 일부가 되는 현상학적 공간을 의도했습니다.",
            "인공조명을 최소화하고 계절과 날씨의 변화를 실내로 고스란히 끌어들여 사용자에게 사유의 순간을 제공합니다."
        ]
    },
    urban: {
        tag: "URBAN & CIRCULATION",
        title: "단절된 도시 인프라를 봉합하는 입체 공공 보행축",
        bullets: [
            "100년간 동서로 단절되었던 철도 부지 상부를 12m 레벨의 입체 트러스 브릿지로 직결했습니다.",
            "단순 통로가 아닌 계단식 야외 도서관과 테라스 정원을 지그재그로 오르내리는 '경험적 연속 동선'을 구축했습니다.",
            "주변 주거지와 상업지를 자연스럽게 묶어 시민 누구나 머무를 수 있는 입체 도시 공원으로 기능합니다."
        ]
    },
    structure: {
        tag: "STRUCTURE & SUSTAINABILITY",
        title: "내후성 강판(Corten Steel)과 중목구조(Glulam)를 통한 지속가능성",
        bullets: [
            "시간이 지날수록 자연스럽게 산화 피막을 형성하여 별도의 도장 유지보수가 필요 없는 코르텐강을 주외장재로 채택했습니다.",
            "주거 프로젝트에는 탄소 저감 효과가 뛰어난 중목구조(Glulam)와 삼나무 탄화목을 결합하여 친환경성을 극대화했습니다.",
            "외피 단열 성능 강화 및 자연 환기용 아트리움 설계를 통해 연간 냉난방 부하를 약 18% 절감하도록 계획했습니다."
        ]
    },
    computational: {
        tag: "COMPUTATIONAL PROCESS & TECH",
        title: "알고리즘 기반 일조 분석 및 파라메트릭 매스 최적화",
        bullets: [
            "Rhino & Grasshopper 환경에서 주변 건물 그림자 간섭 데이터를 분석해 일조량이 가장 풍부한 각도로 매스를 분절했습니다.",
            "Ladybug 플러그인을 활용한 일사량 시뮬레이션을 통해 계절별 직사광을 효과적으로 차폐하는 루버 핀(Louver Fin) 간격을 산출했습니다.",
            "Blender 및 Three.js WebGL 파이프라인을 구축하여 3D 형태 스터디를 웹 브라우저에서 실시간으로 검토할 수 있도록 구현했습니다."
        ]
    }
};

function switchBriefing(type) {
    document.querySelectorAll('.r-tab').forEach(btn => btn.classList.remove('active'));
    event?.currentTarget?.classList.add('active');

    const data = briefingData[type];
    if (!data) return;

    const display = document.getElementById('briefing-display');
    display.innerHTML = `
        <div class="briefing-box">
            <span class="briefing-tag">${data.tag}</span>
            <h4 class="briefing-heading">${data.title}</h4>
            <ul class="briefing-list">
                ${data.bullets.map(b => `<li><span class="bullet-dot">▸</span> <span>${b}</span></li>`).join('')}
            </ul>
        </div>
    `;
}

// ==========================================================================
// 🤖 5. Floating AI Docent Chatbot Logic (하이브리드: 룰베이스 B + Gemini A)
// ==========================================================================

let userGeminiApiKey = localStorage.getItem('archi_gemini_key') || '';

// Compatibility alias
const projectsData = archiveData;

// 5-1. 시나리오 룰베이스 답변 데이터베이스 (신구대학교 건축학과 진기왕 기말 연구 아카이브 특화)
const scenarioResponses = [
    {
        keywords: ["진기왕", "소개", "누구", "학생", "신구대", "신구대학교"],
        answer: "안녕하세요! 신구대학교 건축학과 <strong>진기왕</strong> 학생의 건축 연구 아카이브입니다. 본 홈페이지는 2026 기말 연구 과제로 '현대 건축의 불멸의 유산인 세계적 명작 건축물 10선과 위대한 거장 건축가 10인'을 심층 분석하여 구축한 디지털 포트폴리오 공간입니다."
    },
    {
        keywords: ["건축물", "명작", "작품", "10선", "목록", "빌딩"],
        answer: "조사된 <strong>명작 건축물 10선</strong>은 다음과 같습니다: ①낙수장, ②빌라 사보아, ③시그램 빌딩, ④롱샹 성당, ⑤시드니 오페라 하우스, ⑥구겐하임 미술관 빌바오, ⑦빛의 교회, ⑧퐁피두 센터, ⑨동대문디자인플라자(DDP), ⑩루브르 피라미드입니다. 각 카드를 클릭하시면 구조와 설계 개념의 심층 분석을 확인하실 수 있습니다!"
    },
    {
        keywords: ["건축가", "거장", "10인", "선생", "마스터"],
        answer: "조사된 <strong>위대한 거장 건축가 10인</strong>은 다음과 같습니다: ①르 코르뷔지에, ②미스 반 데어 로에, ③프랭크 로이드 라이트, ④안도 다다오, ⑤자하 하디드, ⑥루이스 칸, ⑦알바 알토, ⑧프랭크 게리, ⑨렌조 피아노, ⑩김수근입니다. 각 건축가의 철학과 대표작, 시대적 기여가 상세히 정리되어 있습니다."
    },
    {
        keywords: ["낙수장", "라이트", "유기적", "폭포"],
        answer: "<strong>낙수장(Fallingwater, 1939)</strong>은 프랭크 로이드 라이트의 유기적 건축 철학이 집약된 걸작입니다. 폭포를 단순 조망하는 대신, 대담한 철근콘크리트 캔틸레버 테라스를 폭포 위에 띄워 암반, 물줄기, 숲과 완벽한 하나의 생명체처럼 호흡하도록 설계되었습니다."
    },
    {
        keywords: ["빌라 사보아", "사보아", "르 코르뷔지에", "5원칙", "필로티"],
        answer: "<strong>빌라 사보아(Villa Savoye, 1931)</strong>는 르 코르뷔지에의 '근대 건축의 5원칙(필로티, 옥상정원, 자유로운 평면, 수평 띠창, 자유로운 입면)'이 타협 없이 온전히 구현된 모더니즘의 선언문이자 '살기 위한 기계'입니다."
    },
    {
        keywords: ["미스", "시그램", "less is more", "유리", "철골"],
        answer: "미스 반 데어 로에의 <strong>시그램 빌딩(1958)</strong>은 'Less is more'의 정수입니다. 값비싼 맨해튼 대지에서 건물을 27m 후퇴시켜 시민에게 공개 광장을 선물했으며, 브론즈 I-Beam 멀리언을 통해 현대 철골 구조의 순수한 비례미를 전 세계에 정립했습니다."
    },
    {
        keywords: ["안도 다다오", "빛의 교회", "노출 콘크리트"],
        answer: "안도 다다오의 <strong>빛의 교회(1989)</strong>는 장식을 배제한 고밀도 노출 콘크리트 벽체를 십자형으로 절개하여, 쏟아져 들어오는 강렬한 자연광만으로 어둠과 빛의 성스러운 숭고미를 창출한 미니멀리즘의 교과서입니다."
    },
    {
        keywords: ["자하 하디드", "ddp", "동대문", "곡면", "비정형"],
        answer: "자하 하디드의 <strong>동대문디자인플라자(DDP, 2014)</strong>는 45,133장의 서로 다른 3D 곡면 알루미늄 패널로 이루어진 세계 최대 규모의 비정형 건축물입니다. 서울 성곽의 역사와 지형의 흐름을 유동적인 3차원 파라메트릭 공간으로 승화시켰습니다."
    },
    {
        keywords: ["김수근", "공간사옥", "벽돌", "한국"],
        answer: "<strong>김수근(1931-1986)</strong> 선생은 한국 현대건축의 거목입니다. 대표작인 '공간사옥'을 통해 검붉은 전돌(벽돌)과 다채로운 스킵플로어로 한옥의 마당과 골목길, 공간의 '켜(Layers)'를 현대 건축에 창조적으로 정착시켰습니다."
    },
    {
        keywords: ["연락처", "이메일", "인스타", "문의", "메일"],
        answer: "신구대학교 건축학과 <strong>진기왕</strong> 학생의 아카이브 연구에 관심을 가져주셔서 감사합니다! 📧 이메일: 2025135002-ship-it@users.noreply.github.com 으로 연락 주시면 상세한 질의응답이나 논의가 가능합니다."
    }
];

// 5-2. 챗봇 열기/닫기 토글
function toggleChatbot() {
    const windowEl = document.getElementById('chatbot-window');
    windowEl.classList.toggle('open');
    if (windowEl.classList.contains('open')) {
        document.getElementById('chatbot-input').focus();
    }
}

// 5-3. 추천 질문 칩 클릭 시 질문 자동 전송
function askChip(questionText) {
    appendChatMessage('user', questionText);
    processChatQuery(questionText);
}

// 5-4. 입력창 Submit 이벤트
function handleChatSubmit(e) {
    e.preventDefault();
    const inputEl = document.getElementById('chatbot-input');
    const text = inputEl.value.trim();
    if (!text) return;

    inputEl.value = '';
    appendChatMessage('user', text);
    processChatQuery(text);
}

// 5-5. 메시지 화면 렌더링
function appendChatMessage(role, text) {
    const messagesWrap = document.getElementById('chatbot-messages');
    const msgDiv = document.createElement('div');
    msgDiv.className = `cb-msg ${role}`;
    
    const bubble = document.createElement('div');
    bubble.className = 'cb-msg-bubble';
    bubble.innerHTML = text.replace(/\n/g, '<br>');

    msgDiv.appendChild(bubble);
    messagesWrap.appendChild(msgDiv);
    messagesWrap.scrollTop = messagesWrap.scrollHeight;
    return bubble;
}

// 5-6. 답변 처리 로직 (옵션 A Gemini API 또는 옵션 B 룰베이스)
async function processChatQuery(userQuery) {
    // 1) 옵션 A: Gemini API 키가 등록되어 있는 경우
    if (userGeminiApiKey) {
        const loadingBubble = appendChatMessage('bot', 'AI 도슨트가 생각 중입니다... 💭');
        try {
            const aiAnswer = await fetchGeminiAnswer(userQuery);
            loadingBubble.innerHTML = aiAnswer.replace(/\n/g, '<br>');
        } catch (err) {
            console.error('Gemini API Error:', err);
            loadingBubble.innerHTML = `⚠️ Gemini API 응답 중 오류가 발생했습니다.<br><small style="color:var(--text-muted);">${err.message}</small><br>상단 ⚙️ 설정에서 API 키를 재확인하거나 룰베이스 모드를 이용해주세요.`;
        }
        return;
    }

    // 2) 옵션 B: 룰베이스 시나리오 매칭 (키 없이 100% 안전)
    const lowerQuery = userQuery.toLowerCase();
    const matched = scenarioResponses.find(item => 
        item.keywords.some(k => lowerQuery.includes(k.toLowerCase()))
    );

    const botResponse = matched 
        ? matched.answer 
        : `좋은 질문 감사합니다! 😊<br><br>현재 <strong>[룰베이스 모드]</strong>로 운영 중입니다. 하단 추천 질문 칩(채광 원리, 캔틸레버 구조, 친환경 재료, 연락처)을 클릭하시면 정확한 해설을 확인하실 수 있습니다.<br><br><small style="color:var(--text-muted);">※ 상단 ⚙️ 아이콘에서 Google Gemini API 키를 등록하시면 자유로운 실시간 AI 대화가 활성화됩니다.</small>`;

    // 타이핑 지연 효과 (실제 응답 느낌 부여)
    const bubble = appendChatMessage('bot', '...');
    setTimeout(() => {
        bubble.innerHTML = botResponse;
        const messagesWrap = document.getElementById('chatbot-messages');
        messagesWrap.scrollTop = messagesWrap.scrollHeight;
    }, 350);
}

// 5-7. Google Gemini REST API 호출기 (자동 모델 탐색 및 스마트 폴백 내장)
// 💡 Auto-Context Injection: 학생이 입력한 projectsData 및 프로필 데이터를 AI에게 자동 주입
function buildArchitectureContext() {
    const studentName = document.querySelector('.f-name')?.innerText?.trim() || '건축학도';
    const heroTitle = document.querySelector('.hero-title')?.innerText?.replace(/\n/g, ' ') || '';
    const heroDesc = document.querySelector('.hero-desc')?.innerText?.trim() || '';

    const projectsSummary = archiveData.map((p, idx) => `
[항목 ${idx + 1}: ${p.title} (${p.type === 'work' ? '건축물' : '건축가'})]
- 구분/연도: ${p.subtitle} (${p.year})
- ${p.meta1_label}: ${p.meta1_val}
- ${p.meta2_label}: ${p.meta2_val}
- ${p.meta3_label}: ${p.meta3_val}
- 핵심 개념/철학: ${p.concept}
- 주요 분석 포인트: ${p.features.join(', ')}
`).join('\n');

    const partsSummary = Object.entries(partAnnotations || {}).map(([key, val]) => `
• ${val.title}: ${val.desc}`).join('');

    return {
        studentName,
        text: `
[학생 프로필]
- 작성자: ${studentName}
- 설계 철학 및 소개: ${heroTitle} / ${heroDesc}

[등록된 프로젝트 상세 데이터]
${projectsSummary}

[3D 매싱 공간 조닝 설명]
${partsSummary}
`
    };
}

async function resolveWorkingEndpoint(apiKey) {
    let cached = localStorage.getItem('archi_gemini_endpoint');
    if (cached) return cached;

    // 1) ListModels API를 통해 현재 키가 지원하는 최적 모델(3.5 lite 등) 동적 탐색
    try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
        if (res.ok) {
            const data = await res.json();
            const genModels = (data.models || []).filter(m => 
                m.supportedGenerationMethods && m.supportedGenerationMethods.includes('generateContent')
            );
            // 3.5 lite, flash-lite, 2.0-flash 순서로 가볍고 빠른 모델 우선 선택
            const preferred = genModels.find(m => m.name.includes('3.5') && m.name.includes('lite'))
                           || genModels.find(m => m.name.includes('flash-lite'))
                           || genModels.find(m => m.name.includes('2.0-flash-lite'))
                           || genModels.find(m => m.name.includes('2.0-flash'))
                           || genModels.find(m => m.name.includes('flash'))
                           || genModels[0];
            if (preferred) {
                const endpoint = `https://generativelanguage.googleapis.com/v1beta/${preferred.name}:generateContent`;
                localStorage.setItem('archi_gemini_endpoint', endpoint);
                console.log('[Gemini] Optimal model detected:', preferred.name);
                return endpoint;
            }
        }
    } catch (e) {
        console.warn('[Gemini] ListModels query skipped:', e);
    }

    return "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent";
}

async function fetchGeminiAnswer(prompt) {
    // 💡 학생이 입력한 projectsData를 실시간으로 추출하여 프롬프트 컨텍스트에 자동 결합
    const ctx = buildArchitectureContext();
    const systemInstruction = `
당신은 건축학도 '${ctx.studentName}'의 포트폴리오를 대변하는 친절하고 전문적인 'AI 건축 도슨트'입니다.
다음은 학생이 웹사이트에 직접 등록한 공식 설계 데이터와 프로젝트 정보입니다:

${ctx.text}

[지침]:
1. 방문자의 질문에 대해 위 등록된 프로젝트 데이터 및 3D 매싱 정보를 최우선 근거로 활용하여 전문적이면서도 알기 쉽게 설명하세요.
2. 등록되지 않은 허위 사실을 지어내지 마시고, 데이터에 있는 실제 대지, 구조, 설계 의도(Concept)를 인용하세요.
3. 3~4문장 이내의 친절하고 명확한 한국어로 정중하게(해요체) 답변하세요.
`;

    const requestBody = {
        contents: [
            {
                role: "user",
                parts: [
                    { text: `${systemInstruction}\n\n[방문자 질문]: ${prompt}` }
                ]
            }
        ]
    };

    // 지원 모델 후보군 (Gemini 3.5 Lite / Flash-Lite / 2.0 Flash 계열 우선 순회)
    const candidates = [
        localStorage.getItem('archi_gemini_endpoint'),
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent",
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent",
        "https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent"
    ].filter(Boolean);

    const uniqueCandidates = [...new Set(candidates)];
    let lastError = null;

    for (const baseEndpoint of uniqueCandidates) {
        try {
            const url = `${baseEndpoint}?key=${userGeminiApiKey}`;
            const res = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(requestBody)
            });

            if (res.ok) {
                const data = await res.json();
                if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
                    localStorage.setItem('archi_gemini_endpoint', baseEndpoint);
                    return data.candidates[0].content.parts[0].text;
                }
            } else {
                const errJson = await res.json().catch(() => ({}));
                lastError = new Error(errJson.error?.message || `HTTP ${res.status}`);
                // 404(모델 미지원) 또는 지원 중단된 구버전 모델일 경우 다음 최신 모델 시도
                if (res.status === 404 || errJson.error?.message?.includes('not found') || errJson.error?.message?.includes('not supported')) {
                    continue;
                } else {
                    throw lastError;
                }
            }
        } catch (err) {
            lastError = err;
            if (err.message?.includes('not found') || err.message?.includes('not supported') || err.message?.includes('404')) {
                continue;
            }
            throw err;
        }
    }

    throw lastError || new Error("지원되는 Gemini 모델을 찾을 수 없습니다.");
}

// 5-8. API 설정 오버레이 제어
function openChatConfig() {
    document.getElementById('cfg-gemini-key').value = userGeminiApiKey;
    document.getElementById('cb-config-overlay').classList.add('show');
}

function closeChatConfig() {
    document.getElementById('cb-config-overlay').classList.remove('show');
}

async function saveApiKey() {
    const key = document.getElementById('cfg-gemini-key').value.trim();
    if (!key) {
        alert('API Key를 입력해주세요. 키가 없으시면 [룰베이스 모드로 초기화]를 선택하세요.');
        return;
    }
    userGeminiApiKey = key;
    localStorage.setItem('archi_gemini_key', key);
    localStorage.removeItem('archi_gemini_endpoint');
    
    // 키 유효성 및 최적 모델 사전 검색
    await resolveWorkingEndpoint(key);
    
    updateModeBadge();
    closeChatConfig();
    appendChatMessage('bot', '✨ <strong>Gemini AI 연동 완료!</strong><br>이제 자유롭게 무엇이든 질문해 보세요. 포트폴리오 도슨트가 실시간으로 분석하여 답해드립니다.');
}

function resetToRuleMode() {
    userGeminiApiKey = '';
    localStorage.removeItem('archi_gemini_key');
    localStorage.removeItem('archi_gemini_endpoint');
    document.getElementById('cfg-gemini-key').value = '';
    updateModeBadge();
    closeChatConfig();
    appendChatMessage('bot', '🔄 <strong>룰베이스 모드로 전환되었습니다.</strong><br>API 키 없이도 주요 추천 질문 칩에 대한 사전 검증된 설계 해설을 언제든 확인하실 수 있습니다.');
}

function updateModeBadge() {
    const badge = document.getElementById('cb-mode-badge');
    if (!badge) return;
    if (userGeminiApiKey) {
        badge.className = 'cb-status ai-mode';
        badge.innerText = '✨ Gemini AI 모드';
    } else {
        badge.className = 'cb-status rule-mode';
        badge.innerText = '🟢 룰베이스 모드';
    }
}

// Init everything once DOM is ready
window.addEventListener('DOMContentLoaded', () => {
    renderArchiveCards();
    initThreeViewer();
    switchBriefing('concept');
    updateModeBadge();
});
