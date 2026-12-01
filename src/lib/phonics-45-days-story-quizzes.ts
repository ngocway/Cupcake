import type { PhonicsStoryQuizQuestion } from './phonics-45-days-units';

/**
 * Extra 4 comprehension & phonics quiz questions per day (Days 1–45 = 180 questions).
 * Combined with each lesson's original comprehensionQuestion => 5 questions per Story Quiz.
 */
export const PHONICS_EXTRA_STORY_QUIZZES: Record<number, PhonicsStoryQuizQuestion[]> = {
  "1": [
    {
      "question": "What does the fat cat have?",
      "options": [
        "A hat",
        "A bat",
        "A van",
        "A map"
      ],
      "correctAnswer": "A hat",
      "explanation": "[EN] The story says the fat cat has a hat. | [VI] Câu chuyện nói chú mèo béo có một chiếc mũ."
    },
    {
      "question": "Who does the cat see in the story?",
      "options": [
        "A dog",
        "A rat with a bat",
        "A puppy with a bag",
        "A man with a pan"
      ],
      "correctAnswer": "A rat with a bat",
      "explanation": "[EN] The cat sees a rat with a bat. | [VI] Chú mèo nhìn thấy một con chuột cầm gậy bóng chày."
    },
    {
      "question": "Which word from the story rhymes with cat and hat?",
      "options": [
        "Van",
        "Jam",
        "Rat",
        "Fan"
      ],
      "correctAnswer": "Rat",
      "explanation": "[EN] Rat is in the story and rhymes with cat and hat using the at sound. | [VI] Từ rat có trong truyện và vần với cat, hat theo âm at."
    },
    {
      "question": "Which animal sat down at the end of the story?",
      "options": [
        "The tiny rat",
        "A brown bat",
        "A little dog",
        "The fat cat"
      ],
      "correctAnswer": "The fat cat",
      "explanation": "[EN] At the end, the fat cat sat on the mat. | [VI] Ở cuối truyện, chú mèo béo đã ngồi lên tấm thảm."
    }
  ],
  "2": [
    {
      "question": "What does the tall man put in the van?",
      "options": [
        "A hat and a mat",
        "A fan and a pan",
        "A map and a cap",
        "A bag and a tag"
      ],
      "correctAnswer": "A fan and a pan",
      "explanation": "[EN] He puts a fan and a pan in the van. | [VI] Chú ấy đặt một chiếc quạt và một chiếc chảo vào xe tải."
    },
    {
      "question": "What did the puppy run to see?",
      "options": [
        "The red cap",
        "The blue fan",
        "The tin can",
        "The frying pan"
      ],
      "correctAnswer": "The tin can",
      "explanation": "[EN] A puppy ran to see the tin can. | [VI] Một chú cún con chạy tới để xem chiếc lon thiếc."
    },
    {
      "question": "Which word from the story belongs to the an word family?",
      "options": [
        "Pan",
        "Bat",
        "Cap",
        "Ham"
      ],
      "correctAnswer": "Pan",
      "explanation": "[EN] Pan is in the story and ends with the an sound. | [VI] Từ pan có trong truyện và kết thúc bằng vần an."
    },
    {
      "question": "Who rides together in the van at the end?",
      "options": [
        "Two cats",
        "A rat and a bat",
        "Two tall men",
        "The man and puppy"
      ],
      "correctAnswer": "The man and puppy",
      "explanation": "[EN] At the end, the man and puppy ride in the van. | [VI] Cuối truyện, người đàn ông và chú cún cùng đi xe tải."
    }
  ],
  "3": [
    {
      "question": "What color is Sam's cap?",
      "options": [
        "Bright blue",
        "Bright yellow",
        "Bright red",
        "Bright green"
      ],
      "correctAnswer": "Bright red",
      "explanation": "[EN] Sam has a bright red cap. | [VI] Sam có một chiếc mũ lưỡi trai màu đỏ tươi."
    },
    {
      "question": "What does Sam hear at the door?",
      "options": [
        "A gentle tap",
        "A loud bell",
        "A happy bark",
        "A big splash"
      ],
      "correctAnswer": "A gentle tap",
      "explanation": "[EN] He hears a gentle tap at the door. | [VI] Cậu ấy nghe thấy một tiếng gõ nhẹ ở cửa."
    },
    {
      "question": "Which word from the story rhymes with cap and map?",
      "options": [
        "Can",
        "Jam",
        "Dad",
        "Nap"
      ],
      "correctAnswer": "Nap",
      "explanation": "[EN] Nap is in the story and shares the ap ending with cap and map. | [VI] Từ nap có trong truyện và cùng vần ap với cap và map."
    },
    {
      "question": "What does Sam do after the walk?",
      "options": [
        "He reads a book",
        "He takes a cozy nap",
        "He eats a snack",
        "He rides in a van"
      ],
      "correctAnswer": "He takes a cozy nap",
      "explanation": "[EN] After the walk, Sam takes a cozy nap. | [VI] Sau khi đi dạo, Sam ngủ một giấc ngắn thật êm ái."
    }
  ],
  "4": [
    {
      "question": "What does Pam use to make a warm snack?",
      "options": [
        "Fish and chips",
        "Milk and eggs",
        "Apples and nuts",
        "Ham and yam"
      ],
      "correctAnswer": "Ham and yam",
      "explanation": "[EN] Pam makes a warm snack with ham and yam. | [VI] Pam làm một món ăn nhẹ ấm nóng từ thịt nguội và khoai mỡ."
    },
    {
      "question": "Where does the woolly ram walk?",
      "options": [
        "Near the dam",
        "On the mat",
        "Inside the van",
        "Under the tree"
      ],
      "correctAnswer": "Near the dam",
      "explanation": "[EN] A woolly ram walks near the dam. | [VI] Một chú cừu đực lông dày đi dạo gần con đập."
    },
    {
      "question": "Which word from the story ends with the am sound?",
      "options": [
        "Map",
        "Fan",
        "Dam",
        "Hat"
      ],
      "correctAnswer": "Dam",
      "explanation": "[EN] Dam is in the story and ends with the am sound. | [VI] Từ dam có trong truyện và kết thúc bằng vần am."
    },
    {
      "question": "What do they share together at the end?",
      "options": [
        "Soup and rice",
        "Bread and strawberry jam",
        "Cake and ice cream",
        "Juice and cookies"
      ],
      "correctAnswer": "Bread and strawberry jam",
      "explanation": "[EN] At the end, they share bread and strawberry jam together. | [VI] Cuối truyện, họ cùng nhau chia sẻ bánh mì và mứt dâu."
    }
  ],
  "5": [
    {
      "question": "Why does the little lad feel sad at first?",
      "options": [
        "He drops his ice cream",
        "He loses his red cap",
        "He misses the yellow bus",
        "He hurts his foot"
      ],
      "correctAnswer": "He drops his ice cream",
      "explanation": "[EN] The little lad drops his ice cream and feels sad. | [VI] Cậu bé làm rơi que kem của mình và cảm thấy buồn."
    },
    {
      "question": "How does the lad feel about the bad wind?",
      "options": [
        "He is very sleepy",
        "He is quite scared",
        "He is not mad",
        "He is very hungry"
      ],
      "correctAnswer": "He is not mad",
      "explanation": "[EN] The story says he is not mad at the bad wind. | [VI] Câu chuyện nói cậu bé không giận cơn gió xấu tính."
    },
    {
      "question": "Which word from the story rhymes with dad and sad?",
      "options": [
        "Ham",
        "Lad",
        "Pan",
        "Cap"
      ],
      "correctAnswer": "Lad",
      "explanation": "[EN] Lad is in the story and rhymes with dad and sad using the ad sound. | [VI] Từ lad có trong truyện và vần với dad, sad theo âm ad."
    },
    {
      "question": "What do the lad and his dad do at the end?",
      "options": [
        "They run away",
        "They take a nap",
        "They buy a map",
        "They smile again"
      ],
      "correctAnswer": "They smile again",
      "explanation": "[EN] At the end, the lad and his dad smile again. | [VI] Cuối truyện, cậu bé và bố cùng mỉm cười trở lại."
    }
  ],
  "6": [
    {
      "question": "Where is the shiny red tag?",
      "options": [
        "On a hat",
        "On a van",
        "On a bag",
        "On a pan"
      ],
      "correctAnswer": "On a bag",
      "explanation": "[EN] The puppy sees a shiny red tag on a bag. | [VI] Chú cún nhìn thấy chiếc thẻ đỏ bóng trên một chiếc túi."
    },
    {
      "question": "What flies in the breeze in the story?",
      "options": [
        "A colorful flag",
        "A paper map",
        "A yellow bird",
        "A silver jet"
      ],
      "correctAnswer": "A colorful flag",
      "explanation": "[EN] A colorful flag flies in the breeze. | [VI] Một lá cờ đầy màu sắc bay phấp phới trong làn gió nhẹ."
    },
    {
      "question": "Which word from the story belongs to the ag word family?",
      "options": [
        "Sad",
        "Jam",
        "Lap",
        "Rag"
      ],
      "correctAnswer": "Rag",
      "explanation": "[EN] Rag is in the story and ends with the ag sound. | [VI] Từ rag có trong truyện và kết thúc bằng vần ag."
    },
    {
      "question": "What does Mom use to wipe the puppy's paws?",
      "options": [
        "A red cap",
        "A soft rag",
        "A blue mat",
        "A dry fan"
      ],
      "correctAnswer": "A soft rag",
      "explanation": "[EN] Mom wipes his paws with a soft rag. | [VI] Mẹ lau chân cho chú cún bằng một chiếc khăn mềm."
    }
  ],
  "7": [
    {
      "question": "What color is the cab that the tiny crab hops into?",
      "options": [
        "Red",
        "Yellow",
        "Blue",
        "Green"
      ],
      "correctAnswer": "Yellow",
      "explanation": "[EN] A tiny crab hops into a yellow cab. | [VI] Một chú cua nhỏ nhảy vào một chiếc xe taxi màu vàng."
    },
    {
      "question": "What does the crab pull in the science lab?",
      "options": [
        "A bright paper tab",
        "A heavy wooden door",
        "A shiny red flag",
        "A soft blue bag"
      ],
      "correctAnswer": "A bright paper tab",
      "explanation": "[EN] The crab pulls a bright paper tab. | [VI] Chú cua kéo một mẩu giấy màu sáng."
    },
    {
      "question": "Which word from the story rhymes with cab and lab?",
      "options": [
        "Bag",
        "Dad",
        "Crab",
        "Pan"
      ],
      "correctAnswer": "Crab",
      "explanation": "[EN] Crab is in the story and shares the ab ending with cab and lab. | [VI] Từ crab có trong truyện và cùng vần ab với cab và lab."
    },
    {
      "question": "What does the funny crab do in the lab at the end?",
      "options": [
        "He takes a nap",
        "He cries loudly",
        "He eats a yam",
        "He smiles"
      ],
      "correctAnswer": "He smiles",
      "explanation": "[EN] At the end, we see the funny crab smile in the lab. | [VI] Ở cuối truyện, chúng ta thấy chú cua ngộ nghĩnh mỉm cười trong phòng thí nghiệm."
    }
  ],
  "8": [
    {
      "question": "What does Zack put inside a small sack?",
      "options": [
        "Sweet bananas",
        "Toy cars",
        "Yummy apples",
        "Red caps"
      ],
      "correctAnswer": "Yummy apples",
      "explanation": "[EN] Zack puts yummy apples in a small sack. | [VI] Zack bỏ những quả táo ngon lành vào một chiếc túi nhỏ."
    },
    {
      "question": "Where does Zack run in the story?",
      "options": [
        "Along the sunny race track",
        "Near the science lab",
        "Inside the blue van",
        "Around the garden dam"
      ],
      "correctAnswer": "Along the sunny race track",
      "explanation": "[EN] He runs along the sunny race track. | [VI] Cậu ấy chạy dọc theo đường đua đầy nắng."
    },
    {
      "question": "Which word from the story ends with the ack sound?",
      "options": [
        "Crab",
        "Flag",
        "Tap",
        "Sack"
      ],
      "correctAnswer": "Sack",
      "explanation": "[EN] Sack is in the story and ends with the ack sound. | [VI] Từ sack có trong truyện và kết thúc bằng vần ack."
    },
    {
      "question": "Why does Zack come back at the end of the story?",
      "options": [
        "For a nap",
        "For a snack",
        "For a hat",
        "For a map"
      ],
      "correctAnswer": "For a snack",
      "explanation": "[EN] At the end, Zack comes back for a snack. | [VI] Cuối truyện, Zack quay lại để ăn một bữa nhẹ."
    }
  ],
  "9": [
    {
      "question": "What flashes brightly in the sky?",
      "options": [
        "A silver jet",
        "The bright sunlight",
        "A rainbow flag",
        "A shooting star"
      ],
      "correctAnswer": "The bright sunlight",
      "explanation": "[EN] The story says to see the bright sunlight flash in the sky. | [VI] Câu chuyện nói hãy nhìn ánh nắng sáng lóe lên trên bầu trời."
    },
    {
      "question": "Where do the two happy ducks dash?",
      "options": [
        "Into the house",
        "Up the hill",
        "Behind the barn",
        "Toward the pond"
      ],
      "correctAnswer": "Toward the pond",
      "explanation": "[EN] Two happy ducks dash toward the pond. | [VI] Hai chú vịt vui vẻ chạy nhanh về phía cái ao."
    },
    {
      "question": "Which word from the story belongs to the ash word family?",
      "options": [
        "Flash",
        "Track",
        "Crab",
        "Tag"
      ],
      "correctAnswer": "Flash",
      "explanation": "[EN] Flash is in the story and ends with the ash sound. | [VI] Từ flash có trong truyện và kết thúc bằng vần ash."
    },
    {
      "question": "What stays dry at the end of the story?",
      "options": [
        "The green grass",
        "The ducks' wings",
        "The cash",
        "The wooden bridge"
      ],
      "correctAnswer": "The cash",
      "explanation": "[EN] Not even a drop of cash gets wet at the end. | [VI] Cuối truyện, ngay cả một giọt nước cũng không làm ướt tiền mặt."
    }
  ],
  "10": [
    {
      "question": "What is the happy cat wearing?",
      "options": [
        "A cool red cap",
        "A yellow coat",
        "A green vest",
        "A blue scarf"
      ],
      "correctAnswer": "A cool red cap",
      "explanation": "[EN] A happy cat wears a cool red cap. | [VI] Một chú mèo vui vẻ đang đội chiếc mũ lưỡi trai màu đỏ cực ngầu."
    },
    {
      "question": "What do they share and open during the picnic?",
      "options": [
        "Bread and milk",
        "Ham and soup",
        "Fruit and a cold can",
        "Apples and a warm pot"
      ],
      "correctAnswer": "Fruit and a cold can",
      "explanation": "[EN] They share fruit and open a cold can. | [VI] Họ chia sẻ trái cây và mở một lon nước mát lạnh."
    },
    {
      "question": "Which word from the story has the short A vowel sound?",
      "options": [
        "Wet",
        "Bag",
        "Hen",
        "Pin"
      ],
      "correctAnswer": "Bag",
      "explanation": "[EN] Bag is in the story and uses the short A sound. | [VI] Từ bag có trong truyện và chứa âm A ngắn."
    },
    {
      "question": "What kind of day are Dad and the cat having?",
      "options": [
        "A rainy school day",
        "A sleepy winter day",
        "A busy work day",
        "A wonderful picnic day"
      ],
      "correctAnswer": "A wonderful picnic day",
      "explanation": "[EN] The story ends by calling it a wonderful Short A picnic day. | [VI] Câu chuyện kết thúc bằng việc gọi đó là một ngày dã ngoại Short A tuyệt vời."
    }
  ],
  "11": [
    {
      "question": "How does the tiny puppy get wet?",
      "options": [
        "In a bathtub",
        "In a pool",
        "In a pond",
        "In the rain"
      ],
      "correctAnswer": "In the rain",
      "explanation": "[EN] A tiny puppy gets wet in the rain. | [VI] Một chú cún nhỏ bị ướt trong cơn mưa."
    },
    {
      "question": "What does the puppy look up at in the sky?",
      "options": [
        "A colorful kite",
        "A fast silver jet",
        "A bright rainbow",
        "A yellow bird"
      ],
      "correctAnswer": "A fast silver jet",
      "explanation": "[EN] He looks up at a fast silver jet. | [VI] Chú cún ngước nhìn lên một chiếc máy bay phản lực màu bạc bay nhanh."
    },
    {
      "question": "Which word from the story rhymes with pet and vet?",
      "options": [
        "Jet",
        "Bag",
        "Pen",
        "Dad"
      ],
      "correctAnswer": "Jet",
      "explanation": "[EN] Jet appears in the story and rhymes with pet and vet using the et sound. | [VI] Từ jet xuất hiện trong truyện và vần với pet, vet theo âm et."
    },
    {
      "question": "How does the happy pet feel at the end?",
      "options": [
        "Cold and sleepy",
        "Hungry and tired",
        "Warm and set",
        "Wet and sad"
      ],
      "correctAnswer": "Warm and set",
      "explanation": "[EN] At the end, the happy pet is warm and set. | [VI] Cuối truyện, chú thú cưng vui vẻ đã ấm áp và sẵn sàng."
    }
  ],
  "12": [
    {
      "question": "Where does the red hen sit?",
      "options": [
        "Inside a cozy den",
        "On a wooden bench",
        "Under a tall tree",
        "Behind a green hill"
      ],
      "correctAnswer": "Inside a cozy den",
      "explanation": "[EN] A red hen sits inside a cozy den. | [VI] Một cô gà mái đỏ ngồi bên trong một cái hang ấm cúng."
    },
    {
      "question": "What does Ben draw with his blue pen?",
      "options": [
        "Ten flowers",
        "Ten apples",
        "Ten stars",
        "Ten hearts"
      ],
      "correctAnswer": "Ten stars",
      "explanation": "[EN] Ben draws ten stars with his blue pen. | [VI] Ben vẽ mười ngôi sao bằng chiếc bút màu xanh dương của cậu."
    },
    {
      "question": "Which word from the story belongs to the en word family?",
      "options": [
        "Jet",
        "Hen",
        "Red",
        "Bed"
      ],
      "correctAnswer": "Hen",
      "explanation": "[EN] Hen is in the story and ends with the en sound. | [VI] Từ hen có trong truyện và kết thúc bằng vần en."
    },
    {
      "question": "Who cheers for little Ben at the end?",
      "options": [
        "The red hens",
        "The little kids",
        "The happy pets",
        "The friendly men"
      ],
      "correctAnswer": "The friendly men",
      "explanation": "[EN] At the end, the friendly men cheer for little Ben. | [VI] Cuối truyện, những người đàn ông thân thiện cổ vũ cho cậu bé Ben."
    }
  ],
  "13": [
    {
      "question": "Who did Ted feed before sleep?",
      "options": [
        "His little puppy",
        "His pet bird",
        "His cute kitten",
        "His tiny fish"
      ],
      "correctAnswer": "His cute kitten",
      "explanation": "[EN] Ted fed his cute kitten before sleep. | [VI] Ted đã cho chú mèo con đáng yêu của mình ăn trước khi đi ngủ."
    },
    {
      "question": "Where did Ted's mom lead him?",
      "options": [
        "To the cozy room",
        "To the sunny park",
        "To the science lab",
        "To the blue van"
      ],
      "correctAnswer": "To the cozy room",
      "explanation": "[EN] His mom led him to the cozy room. | [VI] Mẹ dẫn cậu ấy đến căn phòng ấm cúng."
    },
    {
      "question": "Which word from the story rhymes with bed and red?",
      "options": [
        "Hen",
        "Pen",
        "Jet",
        "Fed"
      ],
      "correctAnswer": "Fed",
      "explanation": "[EN] Fed appears in the story and rhymes with bed and red using the ed sound. | [VI] Từ fed xuất hiện trong truyện và vần với bed, red theo âm ed."
    },
    {
      "question": "How does Ted feel at the end of the story?",
      "options": [
        "Very hungry",
        "Sleepy",
        "Angry",
        "Excited"
      ],
      "correctAnswer": "Sleepy",
      "explanation": "[EN] At the end, the story says goodnight to sleepy Ted in his red bed. | [VI] Cuối truyện, câu chuyện chúc ngủ ngon cậu bé Ted đang buồn ngủ trên chiếc giường đỏ."
    }
  ],
  "14": [
    {
      "question": "Where does Meg find the speckled egg?",
      "options": [
        "In a tree",
        "By the barn",
        "On a bed",
        "Near a pond"
      ],
      "correctAnswer": "By the barn",
      "explanation": "[EN] Meg finds a speckled egg by the barn. | [VI] Meg tìm thấy một quả trứng có đốm ở cạnh nhà kho."
    },
    {
      "question": "What does the little puppy lift to beg?",
      "options": [
        "One ear",
        "His tail",
        "His nose",
        "One leg"
      ],
      "correctAnswer": "One leg",
      "explanation": "[EN] A little puppy lifts one leg to beg. | [VI] Một chú cún nhỏ nhấc một chân lên để xin ăn."
    },
    {
      "question": "Which word from the story belongs to the eg word family?",
      "options": [
        "Beg",
        "Bed",
        "Ten",
        "Vet"
      ],
      "correctAnswer": "Beg",
      "explanation": "[EN] Beg is in the story and ends with the eg sound. | [VI] Từ beg có trong truyện và kết thúc bằng vần eg."
    },
    {
      "question": "How does Meg keep the warm egg at the end?",
      "options": [
        "Cold and wet",
        "Hidden in a box",
        "Safe and snug",
        "Painted with stars"
      ],
      "correctAnswer": "Safe and snug",
      "explanation": "[EN] At the end, she keeps the warm egg safe and snug. | [VI] Cuối truyện, cô bé giữ quả trứng ấm áp thật an toàn và êm ái."
    }
  ],
  "15": [
    {
      "question": "What does Nell ring in the story?",
      "options": [
        "A golden hand bell",
        "A silver bike bell",
        "A big school bell",
        "A tiny doorbell"
      ],
      "correctAnswer": "A golden hand bell",
      "explanation": "[EN] Nell rings a bright golden hand bell. | [VI] Nell rung một chiếc chuông cầm tay màu vàng óng ánh."
    },
    {
      "question": "How do Nell's friends react when she rings the bell?",
      "options": [
        "They run away",
        "They take a nap",
        "They yell with joy",
        "They sit quietly"
      ],
      "correctAnswer": "They yell with joy",
      "explanation": "[EN] All her friends yell with joy. | [VI] Tất cả bạn bè của cô bé reo hò trong niềm vui."
    },
    {
      "question": "Which word from the story rhymes with bell and shell?",
      "options": [
        "Peg",
        "Den",
        "Bed",
        "Well"
      ],
      "correctAnswer": "Well",
      "explanation": "[EN] Well appears in the story and rhymes with bell and shell using the ell sound. | [VI] Từ well xuất hiện trong truyện và vần với bell, shell theo âm ell."
    },
    {
      "question": "What do Nell and her friends do by the wishing well at the end?",
      "options": [
        "They draw stars",
        "They tell happy tales",
        "They eat sweet jam",
        "They wash their coats"
      ],
      "correctAnswer": "They tell happy tales",
      "explanation": "[EN] At the end, they tell happy tales by the wishing well. | [VI] Cuối truyện, họ kể những câu chuyện vui bên giếng ước."
    }
  ],
  "16": [
    {
      "question": "What color is Dad's cozy vest?",
      "options": [
        "Blue",
        "Green",
        "Red",
        "Yellow"
      ],
      "correctAnswer": "Green",
      "explanation": "[EN] Dad wears his cozy green vest. | [VI] Bố mặc chiếc áo ghi lê màu xanh lá cây ấm áp."
    },
    {
      "question": "Where do they spot the little bird nest?",
      "options": [
        "On the roof",
        "By the barn",
        "Near the pond",
        "In the tree"
      ],
      "correctAnswer": "In the tree",
      "explanation": "[EN] They spot a little bird nest in the tree. | [VI] Họ nhìn thấy một tổ chim nhỏ ở trên cây."
    },
    {
      "question": "Which word from the story belongs to the est word family?",
      "options": [
        "Rest",
        "Bell",
        "Egg",
        "Hen"
      ],
      "correctAnswer": "Rest",
      "explanation": "[EN] Rest is in the story and ends with the est sound. | [VI] Từ rest có trong truyện và kết thúc bằng vần est."
    },
    {
      "question": "What does the story say about the park at the end?",
      "options": [
        "It is very cold",
        "It is too noisy",
        "It is the very best",
        "It is far away"
      ],
      "correctAnswer": "It is the very best",
      "explanation": "[EN] The story ends by saying this park is the very best. | [VI] Câu chuyện kết thúc bằng câu nói công viên này là tuyệt nhất."
    }
  ],
  "17": [
    {
      "question": "What color is the camping tent?",
      "options": [
        "Bright red",
        "Bright green",
        "Bright blue",
        "Bright orange"
      ],
      "correctAnswer": "Bright blue",
      "explanation": "[EN] They put up a bright blue camping tent. | [VI] Họ dựng một chiếc lều cắm trại màu xanh dương tươi sáng."
    },
    {
      "question": "Why do they bend down in the story?",
      "options": [
        "To zip the tent vent",
        "To tie their shoes",
        "To pick up shells",
        "To pet a puppy"
      ],
      "correctAnswer": "To zip the tent vent",
      "explanation": "[EN] They bend down to zip the tent vent. | [VI] Họ cúi xuống để kéo khóa cửa thông gió của lều."
    },
    {
      "question": "Which word from the story ends with the ent sound?",
      "options": [
        "Vest",
        "Vent",
        "Bell",
        "Leg"
      ],
      "correctAnswer": "Vent",
      "explanation": "[EN] Vent appears in the story and ends with the ent sound. | [VI] Từ vent xuất hiện trong truyện và kết thúc bằng vần ent."
    },
    {
      "question": "What do they send under the stars at the end?",
      "options": [
        "Letters",
        "Gifts",
        "Songs",
        "Smiles"
      ],
      "correctAnswer": "Smiles",
      "explanation": "[EN] At the end, they say let us send smiles under the stars. | [VI] Cuối truyện, họ nói hãy cùng gửi những nụ cười dưới bầu trời sao."
    }
  ],
  "18": [
    {
      "question": "Where does the pet cat wake up?",
      "options": [
        "In the blue tent",
        "Under the tree",
        "By the barn",
        "On the soft bed"
      ],
      "correctAnswer": "On the soft bed",
      "explanation": "[EN] The pet cat wakes up on the soft bed. | [VI] Chú mèo cưng thức dậy trên chiếc giường êm ái."
    },
    {
      "question": "What does the storyteller draw with the magic pen?",
      "options": [
        "Ten hearts",
        "Ten stars",
        "Five birds",
        "Three cats"
      ],
      "correctAnswer": "Ten hearts",
      "explanation": "[EN] The storyteller draws ten hearts with a magic pen. | [VI] Người kể chuyện vẽ mười trái tim bằng chiếc bút thần kỳ."
    },
    {
      "question": "Which word from the story has the short E vowel sound?",
      "options": [
        "Cat",
        "Jam",
        "Pen",
        "Map"
      ],
      "correctAnswer": "Pen",
      "explanation": "[EN] Pen is in the story and uses the short E vowel sound. | [VI] Từ pen có trong truyện và chứa âm E ngắn."
    },
    {
      "question": "What should we ring at the end of the story?",
      "options": [
        "The drum",
        "The bell",
        "The horn",
        "The clock"
      ],
      "correctAnswer": "The bell",
      "explanation": "[EN] At the end, the story says to ring the bell because Short E is the best. | [VI] Cuối truyện, câu chuyện bảo hãy rung chuông vì âm E ngắn là tuyệt nhất."
    }
  ],
  "19": [
    {
      "question": "What color is Tim's baseball cap?",
      "options": [
        "Red",
        "Blue",
        "Green",
        "Black"
      ],
      "correctAnswer": "Blue",
      "explanation": "[EN] His blue baseball cap is a great fit. | [VI] Chiếc mũ bóng chày màu xanh dương của Tim rất vừa vặn."
    },
    {
      "question": "What does Tim hit in the story?",
      "options": [
        "The ball",
        "The bell",
        "The drum",
        "The bag"
      ],
      "correctAnswer": "The ball",
      "explanation": "[EN] The story says to watch Tim hit the ball a little bit far. | [VI] Câu chuyện nói hãy xem Tim đánh quả bóng đi khá xa."
    },
    {
      "question": "Which word from the story rhymes with kit and sit?",
      "options": [
        "Pen",
        "Bed",
        "Cap",
        "Fit"
      ],
      "correctAnswer": "Fit",
      "explanation": "[EN] Fit appears in the story and shares the it ending with kit and sit. | [VI] Từ fit xuất hiện trong truyện và cùng vần it với kit và sit."
    },
    {
      "question": "What does Tim do after hitting the ball?",
      "options": [
        "He goes home early",
        "He washes his cap",
        "He sits and rests happily",
        "He opens another box"
      ],
      "correctAnswer": "He sits and rests happily",
      "explanation": "[EN] At the end, Tim goes to sit and rest happily. | [VI] Cuối truyện, Tim đi ngồi xuống và nghỉ ngơi thật vui vẻ."
    }
  ],
  "20": [
    {
      "question": "What does the blue dolphin wave?",
      "options": [
        "Its nose and ears",
        "Its wings and feet",
        "Its tail and fin",
        "Its head and arms"
      ],
      "correctAnswer": "Its tail and fin",
      "explanation": "[EN] A blue dolphin waves its tail and fin. | [VI] Một chú cá heo xanh vẫy đuôi và vây của mình."
    },
    {
      "question": "What does Min get besides a shiny tin box?",
      "options": [
        "A gold pin",
        "A red cap",
        "A blue pen",
        "A silver bell"
      ],
      "correctAnswer": "A gold pin",
      "explanation": "[EN] Min gets a shiny tin box and gold pin. | [VI] Min nhận được một chiếc hộp thiếc sáng bóng và chiếc ghim cài vàng."
    },
    {
      "question": "Which word from the story belongs to the in word family?",
      "options": [
        "Hit",
        "Win",
        "Fit",
        "Kit"
      ],
      "correctAnswer": "Win",
      "explanation": "[EN] Win is in the story and ends with the in sound. | [VI] Từ win có trong truyện và kết thúc bằng vần in."
    },
    {
      "question": "How does the story describe this way to play and win?",
      "options": [
        "Slow",
        "Quiet",
        "Sleepy",
        "Cheerful"
      ],
      "correctAnswer": "Cheerful",
      "explanation": "[EN] The story ends by calling it a cheerful way to play and win. | [VI] Câu chuyện kết thúc bằng việc gọi đó là một cách chơi và chiến thắng thật vui tươi."
    }
  ],
  "21": [
    {
      "question": "What should you zip up before going out?",
      "options": [
        "Your backpack",
        "Your tent",
        "Your boots",
        "Your jacket"
      ],
      "correctAnswer": "Your jacket",
      "explanation": "[EN] The story says to zip up your jacket before going out. | [VI] Câu chuyện dặn hãy kéo khóa áo khoác trước khi ra ngoài."
    },
    {
      "question": "What kind of snacks do they dip?",
      "options": [
        "Soft snacks",
        "Crunchy snacks",
        "Cold snacks",
        "Sour snacks"
      ],
      "correctAnswer": "Crunchy snacks",
      "explanation": "[EN] They dip crunchy snacks without any rip. | [VI] Họ chấm những món ăn vặt giòn rụm mà không làm rách gì cả."
    },
    {
      "question": "Which word from the story rhymes with sip and dip?",
      "options": [
        "Zip",
        "Bin",
        "Tin",
        "Hit"
      ],
      "correctAnswer": "Zip",
      "explanation": "[EN] Zip appears in the story and shares the ip ending with sip and dip. | [VI] Từ zip xuất hiện trong truyện và cùng vần ip với sip và dip."
    },
    {
      "question": "What do they paint with a bright brush tip at the end?",
      "options": [
        "A house",
        "A flower",
        "A rainbow",
        "A dolphin"
      ],
      "correctAnswer": "A rainbow",
      "explanation": "[EN] At the end, the story says to paint a rainbow with a bright brush tip. | [VI] Cuối truyện, câu chuyện nói hãy vẽ một cầu vồng bằng đầu cọ tươi sáng."
    }
  ],
  "22": [
    {
      "question": "Where does the big pink pig love to dig?",
      "options": [
        "In the garden soil",
        "In the sandbox",
        "On the beach",
        "Under the bed"
      ],
      "correctAnswer": "In the garden soil",
      "explanation": "[EN] He loves to dig in the garden soil. | [VI] Chú lợn thích đào bới trong lớp đất vườn."
    },
    {
      "question": "What fruit does the pig find to eat?",
      "options": [
        "A sweet red apple",
        "A yellow banana",
        "A juicy purple fig",
        "A green pear"
      ],
      "correctAnswer": "A juicy purple fig",
      "explanation": "[EN] He finds a juicy purple fig to eat. | [VI] Chú ấy tìm thấy một quả sung tím mọng nước để ăn."
    },
    {
      "question": "Which word from the story belongs to the ig word family?",
      "options": [
        "Zip",
        "Dig",
        "Pin",
        "Lip"
      ],
      "correctAnswer": "Dig",
      "explanation": "[EN] Dig is in the story and ends with the ig sound. | [VI] Từ dig có trong truyện và kết thúc bằng vần ig."
    },
    {
      "question": "What does the happy pig do at the end of the story?",
      "options": [
        "Sleep and snore",
        "Swim and splash",
        "Read and write",
        "Dance and giggle"
      ],
      "correctAnswer": "Dance and giggle",
      "explanation": "[EN] At the end, the happy pig in a wig dances and giggles. | [VI] Cuối truyện, chú lợn đội tóc giả vui vẻ nhảy múa và cười khúc khích."
    }
  ],
  "23": [
    {
      "question": "Who lifts the round lid on his snack box?",
      "options": [
        "Little Sid",
        "A little frog",
        "His dad",
        "A rubber duck"
      ],
      "correctAnswer": "Little Sid",
      "explanation": "[EN] The story says Little Sid lifts the round lid on his snack box. | [VI] Truyện kể rằng bé Sid nhấc chiếc nắp tròn trên hộp đồ ăn nhẹ của mình."
    },
    {
      "question": "What shape is the lid on the snack box?",
      "options": [
        "Square",
        "Round",
        "Triangle",
        "Star"
      ],
      "correctAnswer": "Round",
      "explanation": "[EN] Sid lifts the round lid on his snack box. | [VI] Sid nhấc chiếc nắp tròn trên hộp đồ ăn nhẹ."
    },
    {
      "question": "Which word in the story rhymes with kid?",
      "options": [
        "Box",
        "Pool",
        "Lid",
        "Duck"
      ],
      "correctAnswer": "Lid",
      "explanation": "[EN] Lid and kid both end with the same id sound in the story. | [VI] Từ lid và kid cùng có vần id giống nhau trong câu chuyện."
    },
    {
      "question": "Where did the rubber duck hide at the end of the story?",
      "options": [
        "Inside the snack box",
        "Under the pool",
        "On top of the lid",
        "Behind his float ring"
      ],
      "correctAnswer": "Behind his float ring",
      "explanation": "[EN] At the end, a rubber duck hid behind his float ring. | [VI] Ở cuối truyện, một chú vịt cao su đã trốn phía sau chiếc phao bơi của Sid."
    }
  ],
  "24": [
    {
      "question": "Who walks up the sunny green hill?",
      "options": [
        "Sam",
        "Jill",
        "Nick",
        "Bob"
      ],
      "correctAnswer": "Jill",
      "explanation": "[EN] The story begins with Jill walking up the sunny green hill. | [VI] Câu chuyện bắt đầu với việc bạn Jill đi bộ lên ngọn đồi xanh đầy nắng."
    },
    {
      "question": "What does Jill help fill with fresh water?",
      "options": [
        "Cups",
        "Jars",
        "Buckets",
        "Bottles"
      ],
      "correctAnswer": "Buckets",
      "explanation": "[EN] Jill helps fill buckets with fresh water. | [VI] Jill giúp đổ đầy nước mát vào những chiếc xô."
    },
    {
      "question": "Which word from the story ends with the same sound as hill?",
      "options": [
        "Spill",
        "Water",
        "Green",
        "Walk"
      ],
      "correctAnswer": "Spill",
      "explanation": "[EN] Hill and spill both end with the ill sound in the story. | [VI] Từ hill và spill cùng kết thúc bằng vần ill trong truyện."
    },
    {
      "question": "Why should Jill walk carefully at the end?",
      "options": [
        "To catch a butterfly",
        "To find a hidden box",
        "To race down the hill",
        "So not a drop will spill"
      ],
      "correctAnswer": "So not a drop will spill",
      "explanation": "[EN] The ending says to walk carefully so not a drop will spill. | [VI] Cuối truyện nhắc đi cẩn thận để không làm đổ một giọt nước nào."
    }
  ],
  "25": [
    {
      "question": "What sound does the wall clock make in the story?",
      "options": [
        "Tick, tick",
        "Boom, boom",
        "Ding, dong",
        "Ring, ring"
      ],
      "correctAnswer": "Tick, tick",
      "explanation": "[EN] Nick hears the wall clock go tick, tick. | [VI] Nick nghe thấy chiếc đồng hồ treo tường kêu tích tắc."
    },
    {
      "question": "What does Nick help pick up before going outside?",
      "options": [
        "His red shoes",
        "Every colorful toy brick",
        "His school books",
        "A shiny blue hat"
      ],
      "correctAnswer": "Every colorful toy brick",
      "explanation": "[EN] Nick helps pick up every colorful toy brick. | [VI] Nick giúp nhặt gọn từng viên gạch đồ chơi nhiều màu sắc."
    },
    {
      "question": "Which word in the story rhymes with kick?",
      "options": [
        "Wall",
        "Ball",
        "Clock",
        "Sick"
      ],
      "correctAnswer": "Sick",
      "explanation": "[EN] Kick and sick both have the ick ending sound in the story. | [VI] Từ kick và sick đều có vần ick giống nhau trong bài đọc."
    },
    {
      "question": "How does Nick feel today in the story?",
      "options": [
        "Sleepy and sad",
        "Hungry and tired",
        "Healthy and not sick",
        "Cold and wet"
      ],
      "correctAnswer": "Healthy and not sick",
      "explanation": "[EN] The story tells us Nick is healthy and not sick at all today. | [VI] Truyện kể rằng hôm nay Nick rất khỏe mạnh và không hề bị ốm."
    }
  ],
  "26": [
    {
      "question": "Who puts shiny pebbles in a glass dish?",
      "options": [
        "Jill",
        "Trish",
        "Meg",
        "Nell"
      ],
      "correctAnswer": "Trish",
      "explanation": "[EN] Trish puts shiny pebbles in a glass dish. | [VI] Bạn Trish đặt những viên sỏi lấp lánh vào chiếc đĩa thủy tinh."
    },
    {
      "question": "What does Trish put inside the glass dish?",
      "options": [
        "Green leaves",
        "Yellow flowers",
        "Shiny pebbles",
        "Little shells"
      ],
      "correctAnswer": "Shiny pebbles",
      "explanation": "[EN] Trish puts shiny pebbles in a glass dish. | [VI] Trish bỏ những viên sỏi sáng bóng vào trong đĩa thủy tinh."
    },
    {
      "question": "Which word from the story rhymes with dish?",
      "options": [
        "Wish",
        "Glass",
        "Orange",
        "Eyes"
      ],
      "correctAnswer": "Wish",
      "explanation": "[EN] Dish and wish share the same ish sound in the story. | [VI] Từ dish và wish có chung vần ish trong câu chuyện."
    },
    {
      "question": "What should you do at the end of the story?",
      "options": [
        "Jump into the water",
        "Sing a loud song",
        "Open the glass dish",
        "Close your eyes and make a sweet wish"
      ],
      "correctAnswer": "Close your eyes and make a sweet wish",
      "explanation": "[EN] The story ends with closing your eyes and making a sweet wish. | [VI] Cuối truyện khuyên bạn nhắm mắt lại và ước một điều ước ngọt ngào."
    }
  ],
  "27": [
    {
      "question": "Who climbs up the grassy hill?",
      "options": [
        "A big dog",
        "A smart kid",
        "A brown fox",
        "A red hen"
      ],
      "correctAnswer": "A smart kid",
      "explanation": "[EN] The story says a smart kid climbs up the grassy hill. | [VI] Truyện kể một em bé thông minh leo lên ngọn đồi cỏ xanh."
    },
    {
      "question": "What is the cute pink pig wearing?",
      "options": [
        "A gold star pin",
        "A blue sun hat",
        "A green vest",
        "A yellow scarf"
      ],
      "correctAnswer": "A gold star pin",
      "explanation": "[EN] A cute pink pig wears a gold star pin. | [VI] Chú lợn hồng dễ thương đeo một chiếc ghim hình ngôi sao vàng."
    },
    {
      "question": "Which word from the story has the short i sound?",
      "options": [
        "Star",
        "Gold",
        "Fun",
        "Sip"
      ],
      "correctAnswer": "Sip",
      "explanation": "[EN] Sip has the short i sound in the middle, just like sit and kid. | [VI] Từ sip có âm i ngắn ở giữa, giống như từ sit và kid."
    },
    {
      "question": "What do the kid and the pig drink together?",
      "options": [
        "Warm milk",
        "Hot soup",
        "Cool juice",
        "Sweet tea"
      ],
      "correctAnswer": "Cool juice",
      "explanation": "[EN] They sit together and sip cool juice on the hill. | [VI] Hai bạn ngồi cùng nhau và nhâm nhi nước ép mát lạnh trên đồi."
    }
  ],
  "28": [
    {
      "question": "Who stirs the warm soup in the pot?",
      "options": [
        "Dad",
        "Teddy",
        "Mom",
        "Sid"
      ],
      "correctAnswer": "Mom",
      "explanation": "[EN] Mom stirs warm soup in a big polka-dot pot. | [VI] Mẹ khuấy nồi súp ấm trong chiếc nồi chấm bi lớn."
    },
    {
      "question": "Where does Teddy nap quietly?",
      "options": [
        "On a little cot",
        "Under a table",
        "On a green rug",
        "Inside a tent"
      ],
      "correctAnswer": "On a little cot",
      "explanation": "[EN] Teddy naps quietly on a little cot. | [VI] Bạn gấu Teddy ngủ trưa yên tĩnh trên một chiếc giường gấp nhỏ."
    },
    {
      "question": "Which word from the story rhymes with pot?",
      "options": [
        "Soup",
        "Warm",
        "Teddy",
        "Hot"
      ],
      "correctAnswer": "Hot",
      "explanation": "[EN] Pot and hot both end with the ot sound in the story. | [VI] Từ pot và hot cùng kết thúc bằng vần ot trong truyện."
    },
    {
      "question": "Why do we have to wait a minute before eating?",
      "options": [
        "Because Teddy is still cooking",
        "Because the pot is very hot",
        "Because Mom lost her spoon",
        "Because the soup is missing"
      ],
      "correctAnswer": "Because the pot is very hot",
      "explanation": "[EN] The story says to wait a minute because the pot is very hot. | [VI] Truyện nhắc hãy đợi một chút vì chiếc nồi đang rất nóng."
    }
  ],
  "29": [
    {
      "question": "Which animal loves to hop in the story?",
      "options": [
        "A bouncy bunny",
        "A green frog",
        "A brown puppy",
        "A yellow duck"
      ],
      "correctAnswer": "A bouncy bunny",
      "explanation": "[EN] The story begins with a bouncy bunny who loves to hop. | [VI] Câu chuyện bắt đầu với chú thỏ năng động rất thích nhảy lò cò."
    },
    {
      "question": "What does the bunny see float and pop?",
      "options": [
        "Red balloons",
        "Paper airplanes",
        "Shiny bubbles",
        "Soft snowflakes"
      ],
      "correctAnswer": "Shiny bubbles",
      "explanation": "[EN] The bunny sees shiny bubbles float and pop. | [VI] Chú thỏ nhìn thấy những bong bóng lấp lánh bay lên rồi nổ bốp."
    },
    {
      "question": "Which word in the story rhymes with hop?",
      "options": [
        "Spin",
        "Pop",
        "Bunny",
        "Float"
      ],
      "correctAnswer": "Pop",
      "explanation": "[EN] Hop and pop both end with the op sound in the story. | [VI] Từ hop và pop cùng kết thúc bằng vần op trong truyện."
    },
    {
      "question": "Where does the bunny hop at the end of the story?",
      "options": [
        "Into a dark cave",
        "Across a wide river",
        "Inside a cozy barn",
        "Up to the hillside top"
      ],
      "correctAnswer": "Up to the hillside top",
      "explanation": "[EN] At the end, the bunny hops right up to the hillside top. | [VI] Ở cuối truyện, chú thỏ nhảy thẳng lên đỉnh sườn đồi."
    }
  ],
  "30": [
    {
      "question": "What does the cheerful dog go out to do in the morning?",
      "options": [
        "Take a nap",
        "Swim in a pond",
        "Go for a jog",
        "Dig in the mud"
      ],
      "correctAnswer": "Go for a jog",
      "explanation": "[EN] A cheerful dog goes out for a morning jog. | [VI] Chú chó vui vẻ ra ngoài chạy bộ buổi sáng."
    },
    {
      "question": "What covers the forest log?",
      "options": [
        "Soft white fog",
        "Yellow autumn leaves",
        "Bright blue paint",
        "Tiny pink flowers"
      ],
      "correctAnswer": "Soft white fog",
      "explanation": "[EN] Soft white fog covers the forest log. | [VI] Màn sương trắng nhẹ bao phủ khúc gỗ trong rừng."
    },
    {
      "question": "Which word from the story rhymes with dog?",
      "options": [
        "Morning",
        "White",
        "Forest",
        "Log"
      ],
      "correctAnswer": "Log",
      "explanation": "[EN] Dog and log both end with the og sound in the story. | [VI] Từ dog và log cùng kết thúc bằng vần og trong bài đọc."
    },
    {
      "question": "How does the story end for the dog and the frog?",
      "options": [
        "They run away fast",
        "They become best friends",
        "They fall asleep on a rock",
        "They hide in the fog"
      ],
      "correctAnswer": "They become best friends",
      "explanation": "[EN] At the end, the happy dog and frog become best friends. | [VI] Cuối truyện, chú chó và chú ếch vui vẻ trở thành bạn thân của nhau."
    }
  ],
  "31": [
    {
      "question": "What kind of box is in the story?",
      "options": [
        "A tiny cardboard box",
        "A giant painted wooden box",
        "A shiny silver box",
        "A soft blue basket"
      ],
      "correctAnswer": "A giant painted wooden box",
      "explanation": "[EN] The story begins by showing a giant painted wooden box. | [VI] Truyện mở đầu bằng hình ảnh một chiếc hộp gỗ sơn màu khổng lồ."
    },
    {
      "question": "Which animal walks past the box?",
      "options": [
        "A strong brown ox",
        "A little white sheep",
        "A spotted cow",
        "A gray donkey"
      ],
      "correctAnswer": "A strong brown ox",
      "explanation": "[EN] A strong brown ox walks past the box. | [VI] Một chú bò đực màu nâu khỏe mạnh đi ngang qua chiếc hộp."
    },
    {
      "question": "Which word from the story rhymes with box?",
      "options": [
        "Giant",
        "Brown",
        "Fox",
        "Play"
      ],
      "correctAnswer": "Fox",
      "explanation": "[EN] Box and fox both end with the ox sound in the story. | [VI] Từ box và fox cùng kết thúc bằng vần ox trong truyện."
    },
    {
      "question": "What game do the fox and the ox play together?",
      "options": [
        "Tag",
        "Soccer",
        "Hopscotch",
        "Hide-and-seek"
      ],
      "correctAnswer": "Hide-and-seek",
      "explanation": "[EN] At the end, the fox and the ox play hide-and-seek. | [VI] Ở cuối truyện, bạn cáo và bạn bò đực cùng chơi trò trốn tìm."
    }
  ],
  "32": [
    {
      "question": "What color is the happy clock in the story?",
      "options": [
        "Yellow",
        "Purple",
        "Green",
        "Orange"
      ],
      "correctAnswer": "Yellow",
      "explanation": "[EN] The story says tick-tock goes the happy yellow clock. | [VI] Truyện kể rằng chiếc đồng hồ màu vàng vui vẻ kêu tích tắc."
    },
    {
      "question": "What is Brock trying to find in the story?",
      "options": [
        "His red baseball cap",
        "His missing striped sock",
        "His wooden toy car",
        "His blue pencil"
      ],
      "correctAnswer": "His missing striped sock",
      "explanation": "[EN] Brock cannot find his missing striped sock. | [VI] Bạn Brock đang không tìm thấy chiếc tất kẻ sọc bị mất của mình."
    },
    {
      "question": "Which word from the story rhymes with sock?",
      "options": [
        "Door",
        "Shed",
        "Rock",
        "Smooth"
      ],
      "correctAnswer": "Rock",
      "explanation": "[EN] Sock and rock both end with the ock sound in the story. | [VI] Từ sock và rock cùng kết thúc bằng vần ock trong bài đọc."
    },
    {
      "question": "What door does Brock unlock with a click lock?",
      "options": [
        "The kitchen door",
        "The car door",
        "The garden gate",
        "The shed door"
      ],
      "correctAnswer": "The shed door",
      "explanation": "[EN] Brock unlocks the shed door with a click lock before finding his sock. | [VI] Brock mở khóa cửa nhà kho rồi nhìn thấy chiếc tất nằm ngay cạnh hòn đá nhẵn."
    }
  ],
  "33": [
    {
      "question": "Who works hard at his sunny job?",
      "options": [
        "Farmer Bob",
        "Little Sid",
        "Farmer Jack",
        "Uncle Sam"
      ],
      "correctAnswer": "Farmer Bob",
      "explanation": "[EN] Farmer Bob works hard at his sunny job. | [VI] Bác nông dân Bob làm việc chăm chỉ trong công việc đầy nắng ấm."
    },
    {
      "question": "What bobs inside a wooden tub?",
      "options": [
        "Yellow lemons",
        "Green pears",
        "Red apples",
        "Orange carrots"
      ],
      "correctAnswer": "Red apples",
      "explanation": "[EN] Red apples bob inside a wooden tub. | [VI] Những quả táo đỏ nổi bồng bềnh bên trong chiếc chậu gỗ."
    },
    {
      "question": "Which word from the story rhymes with cob?",
      "options": [
        "Sweet",
        "Sob",
        "Corn",
        "Red"
      ],
      "correctAnswer": "Sob",
      "explanation": "[EN] Cob and sob both end with the ob sound in the story. | [VI] Từ cob và sob cùng kết thúc bằng vần ob trong câu chuyện."
    },
    {
      "question": "Why will no one sob at the end of the story?",
      "options": [
        "When playing in the rain",
        "When lifting the heavy tub",
        "When climbing a tall tree",
        "When tasting sweet corn"
      ],
      "correctAnswer": "When tasting sweet corn",
      "explanation": "[EN] The story ends by saying no one will sob when tasting sweet corn. | [VI] Cuối truyện nói rằng sẽ chẳng ai khóc nhè khi được thưởng thức bắp ngô ngọt."
    }
  ],
  "34": [
    {
      "question": "What does Mom do when she smiles?",
      "options": [
        "She claps her hands",
        "She gives a cheerful nod",
        "She waves a flag",
        "She blows a whistle"
      ],
      "correctAnswer": "She gives a cheerful nod",
      "explanation": "[EN] Mom smiles and gives a cheerful nod. | [VI] Mẹ mỉm cười và gật đầu thật vui vẻ."
    },
    {
      "question": "What does Dad hold in the story?",
      "options": [
        "His wooden fishing rod",
        "A big yellow umbrella",
        "A red watering can",
        "A basket of bread"
      ],
      "correctAnswer": "His wooden fishing rod",
      "explanation": "[EN] Dad holds his wooden fishing rod in the story. | [VI] Bố cầm chiếc cần câu bằng gỗ của mình trong câu chuyện."
    },
    {
      "question": "Which word from the story rhymes with pod?",
      "options": [
        "Smile",
        "Pea",
        "Rod",
        "Day"
      ],
      "correctAnswer": "Rod",
      "explanation": "[EN] Pod and rod both end with the od sound in the story. | [VI] Từ pod và rod cùng kết thúc bằng vần od trong bài đọc."
    },
    {
      "question": "What does everyone love at the end of the story?",
      "options": [
        "Rainy nights indoors",
        "Cold winter mornings",
        "Windy walks at dusk",
        "Sunny days with Mom"
      ],
      "correctAnswer": "Sunny days with Mom",
      "explanation": "[EN] The story ends with everyone loving sunny days with Mom. | [VI] Cuối truyện khẳng định mọi người đều yêu những ngày nắng đẹp bên mẹ."
    }
  ],
  "35": [
    {
      "question": "Who does the friendly dog meet in the forest?",
      "options": [
        "A green turtle",
        "A gray rabbit",
        "An orange fox",
        "A white duck"
      ],
      "correctAnswer": "An orange fox",
      "explanation": "[EN] A friendly dog meets an orange fox in the story. | [VI] Một chú chó thân thiện gặp một bạn cáo màu cam trong truyện."
    },
    {
      "question": "What do they unlock with a smile?",
      "options": [
        "The treasure lock",
        "The garden door",
        "A yellow bike",
        "A silver suitcase"
      ],
      "correctAnswer": "The treasure lock",
      "explanation": "[EN] The story says to unlock the treasure lock with a smile. | [VI] Truyện bảo hãy mở chiếc khóa kho báu với một nụ cười."
    },
    {
      "question": "Which word from the story has the short o sound?",
      "options": [
        "Smile",
        "Job",
        "Meet",
        "Bright"
      ],
      "correctAnswer": "Job",
      "explanation": "[EN] Job has the short o sound in the middle, like dog, fox, and lock. | [VI] Từ job có âm o ngắn ở giữa, giống như từ dog, fox và lock."
    },
    {
      "question": "What did the reader master at the end of the story?",
      "options": [
        "Every Short A sound",
        "Every Short E sound",
        "Every Long U sound",
        "Every Short O sound"
      ],
      "correctAnswer": "Every Short O sound",
      "explanation": "[EN] The ending cheers great job mastering every Short O sound. | [VI] Cuối truyện khen ngợi bé đã làm chủ được mọi âm o ngắn."
    }
  ],
  "36": [
    {
      "question": "What sits beside the warm cocoa mug?",
      "options": [
        "A glass jug",
        "A silver spoon",
        "A blue plate",
        "A paper napkin"
      ],
      "correctAnswer": "A glass jug",
      "explanation": "[EN] Beside a warm cocoa mug sits a glass jug. | [VI] Bên cạnh chiếc cốc ca cao ấm có đặt một chiếc bình thủy tinh."
    },
    {
      "question": "What should you not tug too hard on?",
      "options": [
        "The window curtain",
        "The living rug",
        "The plush toy",
        "The cozy blanket"
      ],
      "correctAnswer": "The plush toy",
      "explanation": "[EN] The story warns not to tug too hard on the plush toy. | [VI] Truyện nhắc không nên giật quá mạnh món đồ chơi thú nhồi bông."
    },
    {
      "question": "Which word from the story rhymes with rug?",
      "options": [
        "Glass",
        "Warm",
        "Room",
        "Hug"
      ],
      "correctAnswer": "Hug",
      "explanation": "[EN] Rug and hug both end with the ug sound in the story. | [VI] Từ rug và hug cùng kết thúc bằng vần ug trong truyện."
    },
    {
      "question": "What does the story ask you to give the cozy room at the end?",
      "options": [
        "A gentle wave",
        "A big happy hug",
        "A loud clap",
        "A tiny smile"
      ],
      "correctAnswer": "A big happy hug",
      "explanation": "[EN] At the end, it says to give the cozy room a big happy hug. | [VI] Cuối truyện nhắn bạn hãy dành cho căn phòng ấm cúng một cái ôm thật vui vẻ."
    }
  ],
  "37": [
    {
      "question": "What wakes up early at the start of the story?",
      "options": [
        "The bright golden sun",
        "The sleepy moon",
        "A noisy rooster",
        "A gray cloud"
      ],
      "correctAnswer": "The bright golden sun",
      "explanation": "[EN] The story begins with the bright golden sun waking up early. | [VI] Câu chuyện bắt đầu khi ông mặt trời vàng rực thức dậy từ sớm."
    },
    {
      "question": "Why do the kids run outside?",
      "options": [
        "To wash the car",
        "To sweep the yard",
        "To feed the hens",
        "To play and have fun"
      ],
      "correctAnswer": "To play and have fun",
      "explanation": "[EN] Kids run outside to play and have fun. | [VI] Các bạn nhỏ chạy ra ngoài để vui chơi thỏa thích."
    },
    {
      "question": "Which word from the story rhymes with sun?",
      "options": [
        "Early",
        "Sweet",
        "Fun",
        "Play"
      ],
      "correctAnswer": "Fun",
      "explanation": "[EN] Sun and fun both end with the un sound in the story. | [VI] Từ sun và fun cùng kết thúc bằng vần un trong câu chuyện."
    },
    {
      "question": "What happens to everything under the happy sun?",
      "options": [
        "Everything goes to sleep",
        "Everything shines",
        "Everything turns cold",
        "Everything blows away"
      ],
      "correctAnswer": "Everything shines",
      "explanation": "[EN] At the end, everything shines under the happy sun. | [VI] Ở cuối truyện, mọi thứ đều tỏa sáng rực rỡ dưới ánh mặt trời vui vẻ."
    }
  ],
  "38": [
    {
      "question": "What does the little squirrel build in the forest?",
      "options": [
        "A tall brick tower",
        "A cozy wooden hut",
        "A big stone bridge",
        "A small paper boat"
      ],
      "correctAnswer": "A cozy wooden hut",
      "explanation": "[EN] A little squirrel builds a cozy wooden hut. | [VI] Một chú sóc nhỏ xây dựng một túp lều gỗ ấm cúng."
    },
    {
      "question": "What do we cut to decorate the hut?",
      "options": [
        "Colorful flags",
        "Paper stars",
        "Green ribbons",
        "Round stickers"
      ],
      "correctAnswer": "Colorful flags",
      "explanation": "[EN] The story says let us cut colorful flags for the hut. | [VI] Truyện rủ cùng cắt những lá cờ nhiều màu sắc để trang trí cho túp lều."
    },
    {
      "question": "Which word from the story rhymes with hut?",
      "options": [
        "Door",
        "Forest",
        "Flags",
        "Shut"
      ],
      "correctAnswer": "Shut",
      "explanation": "[EN] Hut and shut both end with the ut sound in the story. | [VI] Từ hut và shut cùng kết thúc bằng vần ut trong bài đọc."
    },
    {
      "question": "What should we do before bedtime?",
      "options": [
        "Open every window wide",
        "Run around the forest",
        "Softly shut the door",
        "Bake a huge pie"
      ],
      "correctAnswer": "Softly shut the door",
      "explanation": "[EN] At the end, it says before bedtime, softly shut the door. | [VI] Cuối truyện dặn trước giờ đi ngủ, hãy nhẹ nhàng đóng cửa lại."
    }
  ],
  "39": [
    {
      "question": "Where does the cute bear cub hop into?",
      "options": [
        "A swimming pool",
        "A muddy puddle",
        "A bubble tub",
        "A wooden basket"
      ],
      "correctAnswer": "A bubble tub",
      "explanation": "[EN] A cute bear cub hops into a bubble tub. | [VI] Một chú gấu con dễ thương nhảy vào bồn tắm đầy bọt xà phòng."
    },
    {
      "question": "What does the bear cub gently rub while washing?",
      "options": [
        "A soft towel",
        "The foamy soap",
        "A pink sponge",
        "A rubber ball"
      ],
      "correctAnswer": "The foamy soap",
      "explanation": "[EN] The bear cub gently rubs the foamy soap. | [VI] Chú gấu con nhẹ nhàng xoa lớp xà phòng nhiều bọt."
    },
    {
      "question": "Which word from the story rhymes with cub?",
      "options": [
        "Tub",
        "Soap",
        "Fresh",
        "Clean"
      ],
      "correctAnswer": "Tub",
      "explanation": "[EN] Cub and tub both end with the ub sound in the story. | [VI] Từ cub và tub cùng kết thúc bằng vần ub trong truyện."
    },
    {
      "question": "How does the little cub smell at the end?",
      "options": [
        "Dusty",
        "Sweet like honey",
        "Salty",
        "Fresh"
      ],
      "correctAnswer": "Fresh",
      "explanation": "[EN] At the end, the clean little cub smells fresh. | [VI] Ở cuối truyện, chú gấu con sạch sẽ có mùi thơm mát."
    }
  ],
  "40": [
    {
      "question": "Where does the silly little pup step?",
      "options": [
        "In soft garden mud",
        "On a wooden bench",
        "Into a toy box",
        "On a sunny porch"
      ],
      "correctAnswer": "In soft garden mud",
      "explanation": "[EN] A silly little pup steps in soft garden mud. | [VI] Một chú cún con tinh nghịch bước chân vào lớp bùn mềm trong vườn."
    },
    {
      "question": "What do we wash on the pup before filling a water cup?",
      "options": [
        "His red collar",
        "His paws",
        "His floppy hat",
        "His blue bowl"
      ],
      "correctAnswer": "His paws",
      "explanation": "[EN] We wash his paws and fill a water cup. | [VI] Chúng ta rửa sạch chân cho chú cún rồi rót đầy một cốc nước."
    },
    {
      "question": "Which word from the story rhymes with pup?",
      "options": [
        "Mud",
        "Bud",
        "Ear",
        "Cup"
      ],
      "correctAnswer": "Cup",
      "explanation": "[EN] Pup and cup both end with the up sound in the story. | [VI] Từ pup và cup cùng kết thúc bằng vần up trong bài đọc."
    },
    {
      "question": "How clean is the good little pup at the end?",
      "options": [
        "Only on his nose",
        "Still muddy on his back",
        "Clean from tail to ear",
        "Wet on one leg"
      ],
      "correctAnswer": "Clean from tail to ear",
      "explanation": "[EN] At the end, the good little pup is clean from tail to ear. | [VI] Cuối truyện, chú cún ngoan đã sạch sẽ từ đuôi đến tận tai."
    }
  ],
  "41": [
    {
      "question": "Where does the big red toy truck get stuck?",
      "options": [
        "In mud",
        "In sand",
        "In snow",
        "In grass"
      ],
      "correctAnswer": "In sand",
      "explanation": "[EN] The story begins with a big red toy truck getting stuck in sand. | [VI] Câu chuyện bắt đầu khi chiếc xe tải đồ chơi màu đỏ bị mắc kẹt trong cát."
    },
    {
      "question": "How does the duck help move the stuck truck?",
      "options": [
        "With a gentle push",
        "With a long rope",
        "With a big shovel",
        "With a wooden stick"
      ],
      "correctAnswer": "With a gentle push",
      "explanation": "[EN] With a gentle push and a bit of luck, the red truck rolls free. | [VI] Với một cú đẩy nhẹ nhàng cùng một chút may mắn, chiếc xe tải đỏ lăn bánh thoát ra."
    },
    {
      "question": "Which word from the story rhymes with duck?",
      "options": [
        "Sand",
        "Free",
        "Truck",
        "Push"
      ],
      "correctAnswer": "Truck",
      "explanation": "[EN] Duck and truck both end with the uck sound in the story. | [VI] Từ duck và truck cùng kết thúc bằng vần uck trong truyện."
    },
    {
      "question": "What sound does the duck make when the truck rolls free?",
      "options": [
        "Beep, beep",
        "Woof, woof",
        "Honk, honk",
        "Quack, quack"
      ],
      "correctAnswer": "Quack, quack",
      "explanation": "[EN] At the end, we hear quack, quack as the red truck rolls free. | [VI] Ở cuối truyện, chú vịt kêu cạp cạp khi chiếc xe tải màu đỏ lăn bánh tự do."
    }
  ],
  "42": [
    {
      "question": "What do all the kids hum in the story?",
      "options": [
        "A sleepy bedtime tune",
        "A sunny marching song",
        "A sad piano song",
        "A soft rain song"
      ],
      "correctAnswer": "A sunny marching song",
      "explanation": "[EN] All the kids hum a sunny marching song. | [VI] Tất cả các bạn nhỏ cùng ngân nga một bài hát hành khúc tươi vui."
    },
    {
      "question": "What do the kids do after they jump up high?",
      "options": [
        "Sit on the grass",
        "Clap their hands",
        "Give a friendly bump",
        "Wave goodbye"
      ],
      "correctAnswer": "Give a friendly bump",
      "explanation": "[EN] The story says to jump up high and give a friendly bump. | [VI] Truyện kể các bạn nhảy lên thật cao và cụng nhẹ vào nhau thật thân thiện."
    },
    {
      "question": "Which word from the story rhymes with drum?",
      "options": [
        "Hum",
        "Tap",
        "Beat",
        "Song"
      ],
      "correctAnswer": "Hum",
      "explanation": "[EN] Drum and hum both end with the um sound in the story. | [VI] Từ drum và hum cùng kết thúc bằng vần um trong bài đọc."
    },
    {
      "question": "What does the story say is super fun at the end?",
      "options": [
        "Painting a big wall",
        "Reading in the dark",
        "Washing the dishes",
        "Making music with friends"
      ],
      "correctAnswer": "Making music with friends",
      "explanation": "[EN] At the end, the story says making music with friends is super fun. | [VI] Cuối truyện khẳng định việc cùng bạn bè chơi nhạc thật là siêu vui."
    }
  ],
  "43": [
    {
      "question": "What color is the toothbrush in the story?",
      "options": [
        "Mint-green",
        "Bright red",
        "Dark blue",
        "Sunny yellow"
      ],
      "correctAnswer": "Mint-green",
      "explanation": "[EN] The story says to pick up your mint-green toothbrush. | [VI] Truyện bảo bạn hãy cầm chiếc bàn chải đánh răng màu xanh bạc hà."
    },
    {
      "question": "How should you wake up at the beginning of the story?",
      "options": [
        "In a big hurry",
        "Very loudly",
        "Calmly with no need to rush",
        "Late at night"
      ],
      "correctAnswer": "Calmly with no need to rush",
      "explanation": "[EN] The first line says to wake up calmly with no need to rush. | [VI] Câu đầu tiên khuyên bạn thức dậy thật bình tĩnh, không cần phải vội vàng."
    },
    {
      "question": "Which word from the story rhymes with brush?",
      "options": [
        "Teeth",
        "Rush",
        "Bright",
        "Wake"
      ],
      "correctAnswer": "Rush",
      "explanation": "[EN] Brush and rush both end with the ush sound in the story. | [VI] Từ brush và rush cùng kết thúc bằng vần ush trong câu chuyện."
    },
    {
      "question": "What are you ready to crush today at the end of the story?",
      "options": [
        "Your breakfast cereal",
        "A pile of dry leaves",
        "Your toy blocks",
        "Your phonics goals"
      ],
      "correctAnswer": "Your phonics goals",
      "explanation": "[EN] At the end, you are ready to crush your phonics goals today. | [VI] Ở cuối truyện, bạn đã sẵn sàng chinh phục các mục tiêu phát âm của mình hôm nay."
    }
  ],
  "44": [
    {
      "question": "Which three animals wake up under the sun?",
      "options": [
        "Cat, Pig, and Dog",
        "Fox, Frog, and Duck",
        "Hen, Cow, and Ram",
        "Bear, Pup, and Rat"
      ],
      "correctAnswer": "Cat, Pig, and Dog",
      "explanation": "[EN] Cat, Pig, and Dog wake up under the sun. | [VI] Bạn Mèo, bạn Lợn và bạn Chó thức dậy dưới ánh nắng mặt trời."
    },
    {
      "question": "What do Cat, Pig, and Dog jump off?",
      "options": [
        "The green hill",
        "The wooden log",
        "The cozy red bed",
        "The yellow van"
      ],
      "correctAnswer": "The cozy red bed",
      "explanation": "[EN] They jump off the cozy red bed together. | [VI] Cả ba bạn cùng nhảy xuống khỏi chiếc giường đỏ êm ái."
    },
    {
      "question": "Which word from the story has the short u vowel sound?",
      "options": [
        "Cat",
        "Bed",
        "Pig",
        "Sun"
      ],
      "correctAnswer": "Sun",
      "explanation": "[EN] Sun has the short u vowel sound, while cat, bed, and pig have short a, e, and i. | [VI] Từ sun có âm u ngắn, còn cat, bed và pig lần lượt có âm a, e và i ngắn."
    },
    {
      "question": "What does every vowel sound shine like at the end?",
      "options": [
        "A rainbow",
        "A star",
        "A lamp",
        "A coin"
      ],
      "correctAnswer": "A star",
      "explanation": "[EN] The story ends with every vowel sound shining like a star. | [VI] Cuối truyện nói rằng mọi âm nguyên âm đều tỏa sáng như một ngôi sao."
    }
  ],
  "45": [
    {
      "question": "Where did you climb to in the story?",
      "options": [
        "To the very top of the map",
        "Up a tall apple tree",
        "Onto a wooden roof",
        "Inside a stone castle"
      ],
      "correctAnswer": "To the very top of the map",
      "explanation": "[EN] The story says you climbed to the very top of the map. | [VI] Truyện chúc mừng bạn đã leo lên đến tận đỉnh cao nhất của bản đồ."
    },
    {
      "question": "What did you do with each word along the way?",
      "options": [
        "You hid each word",
        "You drew a picture",
        "You read each word and gave your best",
        "You skipped the hard words"
      ],
      "correctAnswer": "You read each word and gave your best",
      "explanation": "[EN] You read each word and gave your best. | [VI] Bạn đã đọc từng từ một và cố gắng hết sức mình."
    },
    {
      "question": "Which word from Day 45 ends with the ar sound?",
      "options": [
        "Best",
        "Star",
        "Win",
        "Top"
      ],
      "correctAnswer": "Star",
      "explanation": "[EN] Star ends with the ar sound in the Day 45 story. | [VI] Từ star kết thúc bằng vần ar trong câu chuyện Ngày 45."
    },
    {
      "question": "Who does the story cheer for at the very end?",
      "options": [
        "The sleepy cat",
        "The funny clown",
        "The yellow duck",
        "Our champion reader"
      ],
      "correctAnswer": "Our champion reader",
      "explanation": "[EN] The story ends by cheering hooray for our champion reader. | [VI] Cuối truyện hô vang chúc mừng nhà vô địch đọc sách của chúng ta."
    }
  ]
};
