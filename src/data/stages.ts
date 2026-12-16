import { LessonStage } from '../types/lesson';

export const CORIOLIS_STAGES: LessonStage[] = [
  {
    id: 'stage-0',
    stageNumber: 0,
    navLabel: '階段 0：認知診斷',
    title: '階段 0：現象觀察與認知診斷',
    rightMedia: {
      type: 'youtube',
      title: '科氏力實驗示範影片',
      subtitle: '觀察旋轉平台上的拋球實驗，對比不同視角的軌跡差異',
      url: 'https://www.youtube.com/embed/dt_XJp77-mk',
    },
    steps: [
      {
        id: 'stage-0-step-1',
        stepTitle: '觀察影片並勾選你認為正確的敘述',
        description:
          '右邊的影片是模擬科氏力的實驗。影片中的兩個人在圓盤上丟球，當圓盤旋轉時和圓盤靜止時人所看到的軌跡有一些差異。',
        observationPrompt: '觀察重點：球離手之後，地面攝影機與旋轉平台攝影機各自拍到什麼樣的運動路徑？',
        question: {
          kind: 'multi-select',
          prompt: '請根據你目前對科氏力的了解，從以下選項中勾選所有正確的描述（所有內容都將於後面階段說明）：',
          submitLabel: '送出檢查',
          showDetailedFeedback: false,
          statements: [
            {
              id: 's0-q1',
              text: '科氏力和地球自轉的現象有關',
              isTrueStatement: true,
              clarifiedInStage: '階段2',
            },
            {
              id: 's0-q2',
              text: '因為自轉時高緯度和低緯度的速度不同而產生',
              isTrueStatement: false,
              clarifiedInStage: '階段1',
            },
            {
              id: 's0-q3',
              text: '是指丟出的物體會到不了原本目標位置的現象',
              isTrueStatement: false,
              clarifiedInStage: '階段1',
            },
            {
              id: 's0-q4',
              text: '科氏力會改變觀察者眼中運動物體的方向',
              isTrueStatement: true,
              clarifiedInStage: '階段2',
            },
            {
              id: 's0-q5',
              text: '如果觀察者在自轉軸上就不會有科氏力',
              isTrueStatement: false,
              clarifiedInStage: '階段2',
            },
            {
              id: 's0-q6',
              text: '科氏力使運動物體偏轉的方向與地球自轉方向相同',
              isTrueStatement: false,
              clarifiedInStage: '階段2',
            },
            {
              id: 's0-q7',
              text: '觀察者旋轉得越快會觀察到運動物體偏轉得越快',
              isTrueStatement: true,
              clarifiedInStage: '階段2',
            },
            {
              id: 's0-q8',
              text: '運動物體移動得越快會偏轉得越慢',
              isTrueStatement: false,
              clarifiedInStage: '階段2',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'stage-1',
    stageNumber: 1,
    navLabel: '階段 1：列車模擬',
    title: '階段 1：列車相對運動丟球模擬',
    rightMedia: {
      type: 'webpage',
      title: '列車相對運動丟球模擬器',
      subtitle: '來源：ckchickchi.github.io/Corioliseffect/straight.html',
      url: 'https://ckchickchi.github.io/Corioliseffect/straight.html?embed=1',
      preferredWidth: 1280,
      preferredHeight: 720,
    },
    steps: [
      {
        id: 'stage-1-step-1',
        stepTitle: '步驟 1：',
        description:
          '右側已載入列車相對運動丟球模擬。請調整兩輛列車的速度、丟球的速度後按下出發並觀察結果，請設定以下條件進行模擬：「兩輛列車都靜止」、「一輛列車靜止、一輛列車前進」、「兩輛列車都前進，列車1比較快」、「兩輛列車都前進，列車2比較快」、「兩輛列車都前進，且一樣快」。',
        observationPrompt: '提示：如果操作畫面較擠，可點擊右側工具列的「展開模擬區」放大檢視。',
        question: {
          kind: 'single-choice',
          prompt: '觀察你的模擬結果，以下哪一個敘述最符合列車2的人看到的結果？',
          options: [
            {
              id: 's1-1-a',
              label: '一定能接到球，看見球的軌跡一定是直線',
              isCorrect: false,
              feedback:
                '試著讓兩輛列車的速度不一樣，或是讓一輛列車行駛另一輛停止，再次觀察。',
            },
            {
              id: 's1-1-b',
              label: '不一定能接到球，看見球的軌跡一定是直線',
              isCorrect: true,
              feedback:
                '觀察正確，可以點選下一步繼續！',
            },
            {
              id: 's1-1-c',
              label: '一定能接到球，看見球的軌跡不一定是直線',
              isCorrect: false,
              feedback:
                '試著讓兩輛列車的速度不一樣，或是讓一輛列車行駛另一輛停止，再次觀察。另外，注意斜直線也是直線的一種喔。',
            },
            {
              id: 's1-1-d',
              label: '不一定能接到球，看見球的軌跡不一定是直線',
              isCorrect: false,
              feedback:
                '試著再觀察一下吧，注意斜直線也是直線的一種喔。',
            },
          ],
        },
      },
      {
        id: 'stage-1-step-2',
        stepTitle: '步驟 2：',
        description:
          '配合剛剛觀察到的現象，想一想在物理所學力的作用會造成的影響。如果有必要，可以繼續操作右方的系統幫助思考。',
        question: {
          kind: 'single-choice',
          prompt: '在列車2的人眼中，列車1的人把球丟出去後，在運動過程有沒有力量作用？',
          options: [
            {
              id: 's1-2-a',
              label: '如果列車1有前進就有，如果列車1靜止就沒有',
              isCorrect: false,
              feedback:
                '想一下力對運動會產生什麼影響。',
            },
            {
              id: 's1-2-b',
              label: '如果列車2有前進就有，如果列車2靜止就沒有',
              isCorrect: false,
              feedback:
                '想一下力對運動會產生什麼影響。',
            },
            {
              id: 's1-2-c',
              label: '如果兩輛列車的速度不同就有，如果速度相同就沒有',
              isCorrect: false,
              feedback:
                '有沒有力量作用跟有沒有接到球不一樣喔，想一下力對運動會產生什麼影響。',
            },
            {
              id: 's1-2-d',
              label: '不論列車1和列車2的速度多少都沒有',
              isCorrect: true,
              feedback:
                '觀念正確，等速度直線運動表示沒有受到力量作用喔。',
            },
          ],
        },
      },
      {
        id: 'stage-1-step-3',
        stepTitle: '步驟 3：小結',
        description:
          '有些人會用「地球自轉時，不同緯度公轉時移動的速率不同。」來解釋科氏力。但是從列車的例子會發現，如果都是等速度前進，只是相對速度不同的話，不會出現一開始影片中球「轉彎」的現象，也就不需要引入科氏力了。',
        question: {
          kind: 'summary',
          keyTakeaways: [
            '有沒有受到力量作用，不能只看到達位置是否和原本的目標不同。',
            '力會產生「加速度」，也就是要產生「速度改變」的現象。',
          ],
          nextPreview: '點擊下方按鈕進入「階段 2：圓盤丟球模擬」，右側將切換為旋轉圓盤模擬網頁。',
        },
      },
    ],
  },
  {
    id: 'stage-2',
    stageNumber: 2,
    navLabel: '階段 2：圓盤模擬',
    title: '階段 2：圓盤丟球模擬',
    rightMedia: {
      type: 'webpage',
      title: '旋轉圓盤丟球模擬器',
      subtitle: '來源：ckchickchi.github.io/Corioliseffect/disc.html',
      url: 'https://ckchickchi.github.io/Corioliseffect/disc.html?embed=1',
      preferredWidth: 1280,
      preferredHeight: 720,
    },
    steps: [
      {
        id: 'stage-2-step-1',
        stepTitle: '步驟 1：對比不同觀察者看見的視角',
        description:
          '右側已切換為「圓盤丟球模擬網頁」。按下「開始」後圓盤會轉動，同時丟球者(橘色)會丟出球，左下方為觀察者1(綠色)看到的樣子，右下角為觀察者2(紫色)看到的樣子。',
        observationPrompt: '觀察重點：改變丟球者和觀察者的位置，並注意觀察者看到的球運動軌跡是否有改變方向。',
        question: {
          kind: 'multi-select',
          prompt: '在以下哪些情況觀察者眼中球不是直線？',
          helperText: '請勾選所有符合的條件後送出檢核（可複選）。',
          submitLabel: '送出檢核',
          evaluationMode: 'overall',
          correctOverallFeedback: '完全正確，請點選下一步繼續。',
          incorrectOverallFeedback: '似乎有些地方不對喔，再多觀察一下。',
          statements: [
            {
              id: 's2-1-1',
              text: '丟球者在圓盤中心、觀察者在圓盤中心',
              isTrueStatement: true,
            },
            {
              id: 's2-1-2',
              text: '丟球者在圓盤中心、觀察者在圓盤邊緣',
              isTrueStatement: true,
            },
            {
              id: 's2-1-3',
              text: '丟球者在圓盤中心、觀察者在圓盤外面',
              isTrueStatement: false,
            },
            {
              id: 's2-1-4',
              text: '丟球者在圓盤邊緣、觀察者在圓盤中心',
              isTrueStatement: true,
            },
            {
              id: 's2-1-5',
              text: '丟球者在圓盤邊緣、觀察者在圓盤邊緣',
              isTrueStatement: true,
            },
            {
              id: 's2-1-6',
              text: '丟球者在圓盤邊緣、觀察者在圓盤外面',
              isTrueStatement: false,
            },
            {
              id: 's2-1-7',
              text: '丟球者在圓盤外面、觀察者在圓盤中心',
              isTrueStatement: true,
            },
            {
              id: 's2-1-8',
              text: '丟球者在圓盤外面、觀察者在圓盤邊緣',
              isTrueStatement: true,
            },
            {
              id: 's2-1-9',
              text: '丟球者在圓盤外面、觀察者在圓盤外面',
              isTrueStatement: false,
            },
          ],
        },
      },
      {
        id: 'stage-2-step-2',
        stepTitle: '步驟 2：找出軌跡彎曲的主要原因',
        description:
          '綜合剛才在各種丟球者與觀察者位置下的測試結果，思考造成球軌跡看起來彎曲的關鍵因素是什麼。',
        question: {
          kind: 'single-choice',
          prompt: '從剛剛觀察的結果，會看到球的軌跡彎曲的主要原因是什麼？',
          options: [
            {
              id: 's2-2-a',
              label: '丟球者隨著時間移動',
              isCorrect: false,
              feedback: '試著讓丟球者在圓盤外，觀察者在圓盤上再觀察一次',
            },
            {
              id: 's2-2-b',
              label: '觀察者隨著時間移動',
              isCorrect: false,
              feedback: '試著讓觀察者在圓盤中心再觀察一次',
            },
            {
              id: 's2-2-c',
              label: '丟球者隨著時間旋轉',
              isCorrect: false,
              feedback: '試著讓丟球者在圓盤外，觀察者在圓盤上再觀察一次',
            },
            {
              id: 's2-2-d',
              label: '觀察者隨著時間旋轉',
              isCorrect: true,
              feedback:
                '當觀察者在旋轉時，本來應該慣性運動的物體方向改變了！！為了描述這個現象，科學家將這個方向改變的力稱為科氏力。',
            },
          ],
        },
      },
      {
        id: 'stage-2-step-3',
        stepTitle: '步驟 3：比較旋轉方向與速度對軌跡的影響',
        description:
          '請讓丟球者在圓盤外、觀察者1在圓盤中心、觀察者2在圓盤邊緣，比較兩個觀察者看到的軌跡並回答以下問題。',
        question: {
          kind: 'single-choice-group',
          helperText: '完成下方全部四題並答對後，即可進入下一階段。',
          questions: [
            {
              id: 's2-3-q1',
              prompt: '觀察者1和觀察者2看見的球轉一圈需要的時間誰比較快？',
              options: [
                {
                  id: 's2-3-q1-a',
                  label: '觀察者1',
                  isCorrect: false,
                  feedback: '請仔細觀察兩個畫面的軌跡。',
                },
                {
                  id: 's2-3-q1-b',
                  label: '觀察者2',
                  isCorrect: false,
                  feedback: '請仔細觀察兩個畫面的軌跡。',
                },
                {
                  id: 's2-3-q1-c',
                  label: '一樣快',
                  isCorrect: true,
                  feedback: '不論是在圓盤中央還是在圓盤邊緣，旋轉時面對的方向相同，因此看到的球方向變化相同。',
                },
              ],
            },
            {
              id: 's2-3-q2',
              prompt:
                '請點選右上方的圓盤旋轉方向，並觀察觀察者畫面中的軌跡。觀察者看到球的偏轉方向和觀察者本身的旋轉方向有什麼關係？',
              options: [
                {
                  id: 's2-3-q2-a',
                  label: '兩者相同',
                  isCorrect: false,
                  feedback:
                    '當觀察者隨著圓盤逆時針轉時，觀察者看到的球會順時針轉還是逆時針轉？',
                },
                {
                  id: 's2-3-q2-b',
                  label: '兩者相反',
                  isCorrect: true,
                  feedback:
                    '當觀察者旋轉時，會看到應該慣性運動的物體方向反方向旋轉。即科氏力會使北半球運動的物體往右偏、南半球運動的物體往左偏。',
                },
              ],
            },
            {
              id: 's2-3-q3',
              prompt:
                '請試著改變圓盤旋轉速度，並觀察觀察者畫面中的軌跡。當圓盤轉動速度變快時，球轉一圈需要的時間有何變化？',
              options: [
                {
                  id: 's2-3-q3-a',
                  label: '變快',
                  isCorrect: true,
                  feedback:
                    '當觀察者轉了一圈後，看到球的運動方向會變回跟一開始相同。因此旋轉速度越快，球的方向變化也會越快。',
                },
                {
                  id: 's2-3-q3-b',
                  label: '變慢',
                  isCorrect: false,
                  feedback: '試著將圓盤旋轉速度調整成"0.02圈/秒"和"0.16圈/秒"進行比較。',
                },
                {
                  id: 's2-3-q3-c',
                  label: '不變',
                  isCorrect: false,
                  feedback: '試著將圓盤旋轉速度調整成"0.02圈/秒"和"0.16圈/秒"進行比較。',
                },
              ],
            },
            {
              id: 's2-3-q4',
              prompt:
                '請將圓盤旋轉速度調整到最快，並試著改變球的速度，觀察觀察者畫面中的軌跡。當球的速度變快時，球轉一圈需要的時間有何變化？',
              options: [
                {
                  id: 's2-3-q4-a',
                  label: '變快',
                  isCorrect: false,
                  feedback: '試著將球的速度調整成"1.0 m/s"和"2.0 m/s"進行比較。',
                },
                {
                  id: 's2-3-q4-b',
                  label: '變慢',
                  isCorrect: false,
                  feedback: '試著將球的速度調整成"1.0 m/s"和"2.0 m/s"進行比較。',
                },
                {
                  id: 's2-3-q4-c',
                  label: '不變',
                  isCorrect: true,
                  feedback:
                    '當觀察者轉了一圈後，看到球的運動方向會變回跟一開始相同。因此不管球的速度多快，相同時間球的方向變化會相同。但是，雖然方向變化量相同，要讓速度快的球改變方向需要的「力」會比速度慢的球更多。',
                },
              ],
            },
          ],
        },
      },
      {
        id: 'stage-2-step-4',
        stepTitle: '步驟 4：小結',
        description:
          '因為科氏力是為了描述「當觀察者旋轉時，會看見運動物體的前進方向改變」而引入的力。',
        summaryBlock: {
          title: '科氏力具備以下特徵：',
          items: [
            '方向保持與運動物體垂直，北半球往右偏、南半球往左偏。',
            '觀察者旋轉速度越快，科氏力越大。',
            '運動物體的速度越快，科氏力越大。',
          ],
        },
        question: {
          kind: 'single-choice',
          allowAnyAnswerToProceed: true,
          prompt:
            '想一想，如果觀察者在圓盤中心，將一顆球往上方丟。如果不考慮重力的影響，球的運動軌跡會不會轉彎？',
          options: [
            {
              id: 's2-4-a',
              label: '會轉彎',
              isCorrect: false,
              feedback:
                '當觀察者在旋轉時，會看見物體移動方向朝反方向變化，即運動物體的方向改變也會繞著自轉軸旋轉。因此，當球的運動方向沿著自轉軸方向移動時，對圓盤上的觀察者來說球的移動方向不會改變。',
            },
            {
              id: 's2-4-b',
              label: '不會轉彎',
              isCorrect: true,
              feedback:
                '當觀察者在旋轉時，會看見物體移動方向朝反方向變化，即運動物體的方向改變也會繞著自轉軸旋轉。因此，當球的運動方向沿著自轉軸方向移動時，對圓盤上的觀察者來說球的移動方向不會改變。',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'stage-3',
    stageNumber: 3,
    navLabel: '階段 3：立體地球',
    title: '階段 3：從圓盤到地球立體空間',
    rightMedia: {
      type: 'webpage',
      title: '立體地球科氏力互動模擬器',
      subtitle: '來源：ckchickchi.github.io/Corioliseffect/Earth.html',
      url: 'https://ckchickchi.github.io/Corioliseffect/Earth.html',
      preferredWidth: 1280,
      preferredHeight: 720,
    },
    steps: [
      {
        id: 'stage-3-step-1',
        stepTitle: '步驟 1：南北風向在不同緯度的科氏力差異',
        description:
          '在上一個階段的最後我們提到，沿著自轉軸方向運動的物體不會受到科氏力作用影響。接下來我們要將圓盤中看見的科氏力現象延伸到地球的情況。右側已載入「立體地球科氏力互動模擬網頁」。請試著操作模擬器，觀察平面圓盤如何對應到地球不同緯度的局部切平面。',
        observationPrompt: '提示：在人的位置按著滑鼠上下移動可以改變人的緯度，在地球按著滑鼠左右移動可以調整人的位置方便觀察。',
        question: {
          kind: 'single-choice',
          prompt: '請點選「南北方向的風」，接著改變人的緯度，觀察風的「平行自轉軸分量」與「垂直自轉軸分量」。當緯度變高時，會看到什麼變化？',
          options: [
            {
              id: 's3-1-a',
              label: '垂直自轉軸的分量變大，平行自轉軸的分量變小',
              isCorrect: true,
              feedback: '觀察正確。其中平行自轉軸的分量對觀察者來說不會造成偏轉，實際上產生科氏力偏轉效應的只有垂直自轉軸的分量。因此緯度越高，受到的科氏力偏轉效應會越大。',
            },
            {
              id: 's3-1-b',
              label: '垂直自轉軸的分量變小，平行自轉軸的分量變大',
              isCorrect: false,
              feedback: '把人放到地球的最右邊，再次拉動人的緯度觀察藍色虛線。',
            },
            {
              id: 's3-1-c',
              label: '垂直自轉軸和平行自轉軸的分量都變大',
              isCorrect: false,
              feedback: '把人放到地球的最右邊，再次拉動人的緯度觀察藍色虛線。',
            },
            {
              id: 's3-1-d',
              label: '垂直自轉軸和平行自轉軸的分量都變小',
              isCorrect: false,
              feedback: '把人放到地球的最右邊，再次拉動人的緯度觀察藍色虛線。',
            },
          ],
        },
      },
      {
        id: 'stage-3-step-2',
        stepTitle: '步驟 2：南北風向的科氏力方向',
        description: '請試著改變人所在的半球（北半球／南半球）以及風向（向北吹／向南吹）並觀察「風平行自轉軸的分量」和「科氏力」的方向。',
        observationPrompt: '提示：可以調整人的位置方便觀察。',
         question: {
          kind: 'single-choice',
          prompt: '根據你的觀察，科氏力對「南北方向運動的物體」作用的偏轉特徵是什麼？',
          options: [
            {
              id: 's3-2-a',
              label: '北半球讓運動物體往右偏、南半球讓運動物體往左偏',
              isCorrect: true,
              feedback: '觀察正確。在北半球，向北移動的運動物體受到的科氏力作用往東，向北移動的運動物體受到的科氏力作用往西，都是往運動方向的右邊偏。同理，在南半球受到的科氏力作用都是往運動物體的左邊偏轉。',
            },
            {
              id: 's3-2-b',
              label: '北半球讓運動物體往左偏、南半球讓運動物體往右偏',
              isCorrect: false,
              feedback: '請將人拉到南半球，設定風向往北吹。此時科氏力的方向往東還是往西呢？請從這個角度再次觀察四種組合的結果。',
            },
            {
              id: 's3-2-c',
              label: '讓往北運動的物體往右偏、往南運動的物體往左偏',
              isCorrect: false,
              feedback: '請將人拉到南半球，設定風向往北吹。此時科氏力的方向往東還是往西呢？請從這個角度再次觀察四種組合的結果。',
            },
            {
              id: 's3-2-d',
              label: '讓往南運動的物體往左偏、往北運動的物體往右偏',
              isCorrect: false,
              feedback: '請將人拉到北半球，設定風向往北吹。此時科氏力的方向往東還是往西呢？請從這個角度再次觀察四種組合的結果。',
            },
          ],
        },
      },
      {
        id: 'stage-3-step-3',
        stepTitle: '步驟 3：東西風向在不同緯度的科氏力差異',
        description: '請將風向設定為東西方向（向東吹），並將人拉到最右側，接著改變人的緯度，觀察科氏力（紅色箭頭）的大小。',
        question: {
          kind: 'single-choice',
          prompt: '當人的緯度逐漸變高時，會看到什麼現象？',
          options: [
            {
              id: 's3-3-a',
              label: '垂直分量變大、水平分量變小、總量固定不變',
              isCorrect: false,
              feedback: '請先點選赤道後，按著人慢慢往上拉，觀察三條線的長度變化。',
            },
            {
              id: 's3-3-b',
              label: '垂直分量變小、水平分量變大、總量固定不變',
              isCorrect: true,
              feedback: '觀察正確。東西方向的風完全與自轉軸垂直，因此受到的科氏力總量固定。但是隨著緯度不同，地平面的方向會不同，因此科氏力作用在垂直方向和水平方向的分量會不同。然而，在垂直方向上重力和氣壓梯度力都很大，科氏力造成的效果小到可忽略。因此在談地球上的風受到的科氏力影響時，通常是指「水平方向」的科氏力分量。',
            },
            {
              id: 's3-3-c',
              label: '垂直分量和水平都變大、總量變大',
              isCorrect: false,
              feedback: '請先點選赤道後，按著人慢慢往上拉，觀察三條線的長度變化。',
            },
            {
              id: 's3-3-d',
              label: '垂直分量和水平都變小、總量變小',
              isCorrect: false,
              feedback: '請先點選赤道後，按著人慢慢往上拉，觀察三條線的長度變化。',
            },
          ],
        },
      },
      {
        id: 'stage-3-step-4',
        stepTitle: '步驟 4：東西風向的科氏力方向',
        description: '請試著改變人所在的半球（北半球／南半球）以及風向（向東吹／向西吹）並觀察「科氏力的水平分量」和「風向」的方向。',
        observationPrompt: '提示：可以調整人的位置方便觀察。',
        question: {
          kind: 'single-choice',
          prompt: '根據你的觀察，科氏力對「東西方向運動的物體」作用的偏轉特徵是什麼？',
          options: [
            {
              id: 's3-4-a',
              label: '北半球讓運動物體往右偏、南半球讓運動物體往左偏',
              isCorrect: true,
              feedback: '觀察正確。在北半球，向東移動的運動物體受到的科氏力水平分量作用往南，向西移動的運動物體受到的科氏力水平分量往北，都是往運動方向的右邊偏。同理，在南半球受到的科氏力作用都是往運動物體的左邊偏轉。',
            },
            {
              id: 's3-4-b',
              label: '北半球讓運動物體往左偏、南半球讓運動物體往右偏',
              isCorrect: false,
              feedback: '請將人拉到北半球，設定風向往東吹。此時科氏力的水平分量往南還是往北呢？請從這個角度再次觀察四種組合的結果。',
            },
            {
              id: 's3-4-c',
              label: '讓往東運動的物體往右偏、往西運動的物體往左偏',
              isCorrect: false,
              feedback: '請將人拉到南半球，設定風向往東吹。此時科氏力的水平分量往南還是往北呢？請從這個角度再次觀察四種組合的結果。',
            },
            {
              id: 's3-4-d',
              label: '讓往東運動的物體往左偏、往西運動的物體往右偏',
              isCorrect: false,
              feedback: '請將人拉到北半球，設定風向往東吹。此時科氏力的水平分量往南還是往北呢？請從這個角度再次觀察四種組合的結果。',
            },
          ],
        },
      },
      {
        id: 'stage-3-step-5',
        stepTitle: '步驟 5：比較東西風向和南北風向',
        description: '前面為了方便理解，將運動物體分成東西方向和南北方向。接下來我們要將東西方向和南北方向的運動物體受到科氏力的影響整合在一起。',
        question: {
          kind: 'single-choice-group',
          layout: 'vertical',
          helperText: '完成下方兩題並答對後，即可前往步驟 6。如果有需要，可以點選上方的步驟回顧之前的答案，或是再次操作右方的系統得到答案。',
          questions: [
            {
              id: 's3-5-q1',
              prompt: '由步驟2和步驟4的觀察，科氏力對運動物體的方向影響是什麼？',
              options: [
                {
                  id: 's3-5-q1-a',
                  label: '不論在北半球還是在南半球，東西方向運動都會往右偏，南北方向運動都會往左偏',
                  isCorrect: false,
                  feedback: '請再次回顧步驟2跟步驟4的結果',
                },
                {
                  id: 's3-5-q1-b',
                  label: '不論在北半球還是在南半球，東西方向運動都會往左偏，南北方向運動都會往右偏',
                  isCorrect: false,
                  feedback: '請再次回顧步驟2跟步驟4的結果',
                },
                {
                  id: 's3-5-q1-c',
                  label: '不論東西方向還是南北方向的運動物體，北半球都會往右偏，南半球的都會往左偏',
                  isCorrect: true,
                  feedback: '科氏力造成的偏轉方向主要跟觀察者在哪個半球有關，這是因為對旋轉觀察者而言，會看見其他物體以和自己轉動方向的反方向轉動。地球從北極高空往南看逆時針、由西向東自轉。然而不同半球的觀察者「頭頂」的方向不同，南半球的人可視為站在右下方圓盤的另一邊。因此若從南半球的人頭頂往下看，由西向東自轉方向會是順時針。',
                },
                {
                  id: 's3-5-q1-d',
                  label: '不論東西方向還是南北方向的運動物體，北半球都會往左偏，南半球的都會往右偏',
                  isCorrect: false,
                  feedback: '請再次回顧步驟2跟步驟4的結果',
                },
              ],
            },
            {
              id: 's3-5-q2',
              prompt: '請試著調整人的緯度，觀察「南北方向的風」的科氏力、「東西方向的風」的「科氏力水平分量」。科氏力對運動物體影響的大小有什麼特徵？',
              options: [
                {
                  id: 's3-5-q2-a',
                  label: '緯度越高，「南北方向的風的科氏力」和「東西方向的風科氏力水平分量」都越大，而且兩個數值相同。',
                  isCorrect: true,
                  feedback: '南北方向運動的的風只有一部分（垂直自轉軸分量）會受到科氏力影響偏轉，具體強度是原本的風速v₀乘以|sin 緯度|，因此實際的科氏力大小會是圓盤的 |sin 緯度| 倍。(br>東西方向運動的的風雖然會完全受到科氏力影響偏轉，但偏轉的方向只有一部分作用在水平方向，具體大小也是圓盤的 |sin 緯度| 倍。<br>事實上，如果是斜著運動的風（例如東北風），最後科氏力在水平方向的影響也會是圓盤的 |sin 緯度| 倍，有興趣的話可以想想為什麼。',
                },
                {
                  id: 's3-5-q2-b',
                  label: '緯度越高，「南北方向的風的科氏力」和「東西方向的風科氏力水平分量」都越大，但是兩個數值不相同。',
                  isCorrect: false,
                  feedback: '試著比較北極、45°N、赤道的「南北方向的風的科氏力」和「東西方向的風科氏力水平分量」數值',
                },
                {
                  id: 's3-5-q2-c',
                  label: '緯度越高，「南北方向的風的科氏力」和「東西方向的風科氏力水平分量」都越小，而且兩個數值相同。',
                  isCorrect: false,
                  feedback: '試著比較北極、45°N、赤道的「南北方向的風的科氏力」和「東西方向的風科氏力水平分量」數值',
                },
                {
                  id: 's3-5-q2-d',
                  label: '緯度越高，「南北方向的風的科氏力」和「東西方向的風科氏力水平分量」都越小，但是兩個數值不相同。',
                  isCorrect: false,
                  feedback: '試著比較北極、45°N、赤道的「南北方向的風的科氏力」和「東西方向的風科氏力水平分量」數值',
                },
              ],
            },
          ],
        },
      },
      {
        id: 'stage-3-step-6',
        stepTitle: '步驟 6：小結',
        description: '綜合來說，在地球上的運動物體受到科氏力的影響，不論運動物體往哪個方向移動，水平方向的科氏力在北半球都往會使用動物體往右偏、南半球往左偏。同時，水平方向科氏力的大小都會是圓盤上科氏力的 |sin 緯度| 倍。',
        question: {
          kind: 'summary',
          keyTakeaways: [
            '垂直方向因為有更大的作用力，科氏力的影響極小，通常會忽略。',
            '緯度越高時，水平方向的科氏力會越大，。',
            '極區（緯度 90°）：地平面完全垂直於地球自轉軸，效果最接近階段 2 的平面旋轉圓盤。',
            '赤道（緯度 0°）：地平面與自轉軸平行，因此水平方向幾乎沒有科氏偏轉效果。',
          ],
          nextPreview: '點擊下方按鈕進入「階段 4：總結」，查看完整的科氏力核心概念總整理。',
        },
      },
    ],
  },
  {
    id: 'stage-4',
    stageNumber: 4,
    navLabel: '階段 4：總結',
    title: '階段 4：總結',
    rightMedia: {
      type: 'summary-sheet',
      title: '科氏力學習重點總整理',
      subtitle: '從直線慣性、旋轉圓盤到立體地球的核心概念彙整',
      summaryPoints: [
        {
          number: '1.',
          title: '當觀察者旋轉時，會看見應該慣性運動物體的運動方向改變，這個力稱為科氏力。',
        },
        {
          number: '2.',
          title: '科氏力的方向具備以下特徵：',
          subItems: [
            {
              label: '(1)',
              text: '和觀察者旋轉方向相反（垂直自轉軸），且和運動物體的方向垂直。',
            },
            {
              label: '(2)',
              text: '會使北半球的運動物體往右偏，南半球的運動物體往左偏。',
            },
          ],
        },
        {
          number: '3.',
          title: '對地球來說，垂直方向因為更大的力，科氏力的影響極小。因此一般只討論水平方向科氏力的作用。',
        },
        {
          number: '4.',
          title: '科氏力的大小具備以下特徵：',
          subItems: [
            {
              label: '(1)',
              text: '觀察者旋轉角速度越快（固定時間轉動的角度越多），看見的運動物體的方向變化越大，即科氏力越大。',
            },
            {
              label: '(2)',
              text: '對觀察者來說，不同質量、不同速度的運動物體相同時間要變化相同角度。但要使質量大或速度快的物體轉動相同角度需要更大的力，因此科氏力越大。',
            },
            {
              label: '(3)',
              text: '緯度越高時，水平方向科氏力的分量會越大。在南、北極時與圓盤旋轉效果相同，在赤道時則無水平方向科氏力。',
            },
            {
              label: '(4)',
              text: '上述特徵若以公式說明如下',
              formula: '水平方向的科氏力 = -2mvΩ|sin φ|',
            },
          ],
        },
      ],
    },
    steps: [
      {
        id: 'stage-4-step-1',
        stepTitle: '',
        description: '',
        question: {
          kind: 'stage-review',
          prompt: '回顧先前學習階段',
          stageIds: ['stage-0', 'stage-1', 'stage-2', 'stage-3'],
        },
      },
    ],
  },
];
