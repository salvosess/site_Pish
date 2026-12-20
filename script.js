document.addEventListener("DOMContentLoaded", function () {

  console.log("Запуск панорам...");

  // =========================================================
  // НАСТРОЙКИ
  // =========================================================

  const PANO_DIR = "f_sort";
  const MAP_DIR = "f_sort/map";

  const MAP_W = 1280;
  const MAP_H = 1115;

  const FLOORS = {
    1: { dir: "floor1", map: `${MAP_DIR}/map1.png` },
    2: { dir: "floor2", map: `${MAP_DIR}/map2.png` },
    3: { dir: "floor3", map: `${MAP_DIR}/map3.png` }
  };

  const FIRST_SCENE = "f1_x_1fl_cor(1)";

  // =========================================================
  // КАБИНЕТЫ И coridor
  // =========================================================

  const ROOMS = {
    1: {
      k2: [
        ["100 (down)", 1245, 120],
        ["100(up)", 1245, 90],
        ["105", 1245, 450],
        ["111 enter", 1145, 330],
        ["111 end", 1145, 370],
        //["113", 0, 0],
        ["114", 1145, 185]
      ],
      p: [
        ["109", 1145, 560],
        ["119", 970, 730],
        ["120", 910, 730]
      ],
      x: [
        ["1fl_cor(1)", 880, 700],
        ["1fl_cor(2)", 960, 700],
        ["1fl_cor(3)", 1040, 700],
        ["1fl_cor(4)", 1120, 700],
        ["1fl_cor(5)", 1200, 700],
        ["1fl_cor(6)", 1200, 620],
        ["1fl_cor(7)", 1200, 540],
        ["1fl_cor(8)", 1200, 460],
        ["1fl_cor(9)", 1200, 380],
        ["1fl_cor(10)", 1200, 300],
        ["1fl_cor(11)", 1200, 220],
        ["1fl_cor(12)", 1200, 140],
        ["1fl_cor(13)", 1152, 76]
      ]
    },
    2: {
      p: [
        ["201", 1145, 680],
        ["203", 1245, 550],
        ["204 (1)", 1245, 450],
        ["204 (2)", 1245, 450],
        ["204 (3)", 1245, 450],
        ["205", 1245, 390],
        //["206", 1245, 300],
        //["207(1)", 1245, 190],
        //["207(2)", 1245, 190],
        ["209", 1145, 270],
        //["210 (2)", 1145, 350],
        //["210 (3)", 1145, 350],
        //["210 (4)", 1145, 350],
        //["210 (5)", 1145, 350],
        //["210 (6)", 1145, 350],
        ["210", 1145, 350],
        ["211", 1145, 450],
        ["212", 1145, 535],
        ["216", 1140, 730],
        ["217", 1050, 730],
        ["218", 970, 730],
        ["220", 880, 730],
        ["221", 800, 730]
      ],
      x: [
          ["2fl_cor(1)", 780, 700],
          ["2fl_cor(2)", 885, 700],
          ["2fl_cor(3)", 990, 700],
          ["2fl_cor(4)", 1095, 700],
          ["2fl_cor(5)", 1200, 700],
          ["2fl_cor(6)", 1200, 595],
          ["2fl_cor(7)", 1200, 490],
          ["2fl_cor(8)", 1200, 385],
          ["2fl_cor(9)", 1200, 280],
          ["2fl_cor(10)", 1200, 175]
      ]
    },
    3: {
      k2: [],
      p: [
        ["308", 771, 732],
        ["305", 1000, 735]
      ],
      x: [
        ["3fl_cor(1)", 780, 700],
        ["3fl_cor(2)", 910, 700],
        ["3fl_cor(3)", 1060, 700],
        ["3fl_cor(4)", 1210, 700]
      ]
    }
  };

  const GROUP_TITLE = {
    k1: "1 корпус",
    k2: "2 корпус",
    k3: "3 корпус",
    p: "ПИШ",
    x: "Коридор"
  };

  // =========================================================
  // ВСТРОЕННЫЕ СТРЕЛКИ ПЕРЕХОДОВ
  // =========================================================
  // Эти данные зашиты в код. Чтобы добавить/изменить стрелки —
  // правьте этот объект вручную (или снова подключите редактор).

  const DEFAULT_ARROWS = {
    "f1_x_1fl_cor(2)": [
      { "id": "arrow_1797434062624_c65ap7", "to": "f1_x_1fl_cor(3)", "yaw": -90.32517737195525, "pitch": -3.998850082682321 },
      { "id": "arrow_1797762830481_jk5o3c", "to": "f1_x_1fl_cor(1)", "yaw": 84.60518736394765, "pitch": -18.74481950943458 }
    ],
    "f1_x_1fl_cor(3)": [
      { "id": "arrow_1797702386667_7dyhlt", "to": "f1_p_120", "yaw": 62.54524696655158, "pitch": -1.5319808501198915 },
      { "id": "arrow_1797762870013_7in1tu", "to": "f1_x_1fl_cor(2)", "yaw": 88.20560845938702, "pitch": -11.022832230185339 },
      { "id": "arrow_1797762909564_k3yka0", "to": "f1_x_1fl_cor(4)", "yaw": -92.0580110366868, "pitch": -13.025521382053364 }
    ],
    "f1_x_1fl_cor(1)": [
      { "id": "arrow_1797762690319_1xff2a", "to": "f1_x_1fl_cor(2)", "yaw": -89.55398141168016, "pitch": -21.148485660098565 },
      { "id": "arrow_1797762797810_axftjm", "to": "f2_x_2fl_cor(1)", "yaw": 77.25277625139353, "pitch": -17.81133865327502 }
    ],
    "f1_p_120": [
      { "id": "arrow_1797762892182_mq64n9", "to": "f1_x_1fl_cor(3)", "yaw": 62.43222435423525, "pitch": -3.137974201804233 }
    ],
    "f1_x_1fl_cor(4)": [
      { "id": "arrow_1797762929221_jgw6bm", "to": "f1_p_119", "yaw": 58.96939635540172, "pitch": -5.299124374171218 },
      { "id": "arrow_1797762988124_ls0mx6", "to": "f1_x_1fl_cor(5)", "yaw": -94.14022215063717, "pitch": -12.459734444873567 },
      { "id": "arrow_1797763018469_y4kqx1", "to": "f1_x_1fl_cor(3)", "yaw": 81.85011237665861, "pitch": -11.011018881992806 }
    ],
    "f1_p_119": [
      { "id": "arrow_1797762939963_qlnv83", "to": "f1_x_1fl_cor(4)", "yaw": 42.12763086282316, "pitch": 0.06104116740825233 }
    ],
    "f1_x_1fl_cor(5)": [
      { "id": "arrow_1797763035991_ufcema", "to": "f1_x_1fl_cor(4)", "yaw": 89.58469088438265, "pitch": -10.299866153918547 },
      { "id": "arrow_1797763052280_jbuh74", "to": "f1_x_1fl_cor(6)", "yaw": -92.19565550984098, "pitch": -19.73310166022915 }
    ],
    "f1_x_1fl_cor(6)": [
      { "id": "arrow_1797763077377_2n9f7z", "to": "f1_x_1fl_cor(5)", "yaw": 96.52562221117803, "pitch": -29.103888922326725 },
      { "id": "arrow_1797763105690_d3adns", "to": "f1_k2_114", "yaw": -51.85523577715579, "pitch": 4.496789695072585 },
      { "id": "arrow_1797769504562_kpkmmd", "to": "f1_x_1fl_cor(7)", "yaw": -82.9335753091733, "pitch": -12.11646472852939 }
    ],
    "f1_k2_114": [
      { "id": "arrow_1797769495260_nttdh0", "to": "f1_x_1fl_cor(6)", "yaw": 83.0115048072019, "pitch": -2.2054726667815503 }
    ],
    "f1_x_1fl_cor(7)": [
      { "id": "arrow_1797769544764_hb3ury", "to": "f1_x_1fl_cor(6)", "yaw": 170.15186952821958, "pitch": -26.80111587427935 },
      { "id": "arrow_1797769557707_q2v2bs", "to": "f1_x_1fl_cor(8)", "yaw": 0.8521268833585509, "pitch": -25.336640024387297 }
    ],
    "f1_x_1fl_cor(8)": [
      { "id": "arrow_1797769720591_nsk20s", "to": "f1_x_1fl_cor(7)", "yaw": -99.67901186263369, "pitch": -11.911089448045779 },
      { "id": "arrow_1797769726835_8inlhu", "to": "f1_x_1fl_cor(9)", "yaw": 80.77019400109047, "pitch": -15.382362772140304 }
    ],
    "f1_x_1fl_cor(9)": [
      { "id": "arrow_1797769736620_pdijd9", "to": "f1_x_1fl_cor(8)", "yaw": 125.24324965113533, "pitch": -26.960620956364334 },
      { "id": "arrow_1797769744381_ozvixh", "to": "f1_k2_111 enter", "yaw": 105.07789409060399, "pitch": -13.560039917050998 },
      { "id": "arrow_1797769800190_vcl3q4", "to": "f1_x_1fl_cor(10)", "yaw": -54.42658424111875, "pitch": -10.374811206536931 }
    ],
    "f1_k2_111 enter": [
      { "id": "arrow_1797769755561_5k6ggm", "to": "f1_k2_111 end", "yaw": -176.9795713606034, "pitch": -9.527130470354336 },
      { "id": "arrow_1797769780598_8i31ef", "to": "f1_x_1fl_cor(9)", "yaw": -59.33047128102612, "pitch": -6.184948684212092 }
    ],
    "f1_k2_111 end": [
      { "id": "arrow_1797769770137_8o09sm", "to": "f1_k2_111 enter", "yaw": -11.269203011875803, "pitch": -13.421845515827744 }
    ],
    "f1_x_1fl_cor(10)": [
      { "id": "arrow_1797769854386_pcop8v", "to": "f1_x_1fl_cor(9)", "yaw": -93.69175219192917, "pitch": -8.198675178247544 },
      { "id": "arrow_1797769867225_ifxamg", "to": "f1_k2_105", "yaw": -74.8499892020494, "pitch": 1.4051972055176165 },
      { "id": "arrow_1797769877525_1kg1nw", "to": "f1_p_109", "yaw": 121.68576044078006, "pitch": 10.73565822886773 },
      { "id": "arrow_1797769896574_9gdyq3", "to": "f1_x_1fl_cor(11)", "yaw": 81.48176414823052, "pitch": -6.754961111239179 }
    ],
    "f1_x_1fl_cor(11)": [
      { "id": "arrow_1797769923399_dszfzf", "to": "f1_x_1fl_cor(10)", "yaw": -83.42078426763914, "pitch": -8.213049858564153 },
      { "id": "arrow_1797769943515_erk531", "to": "f1_x_1fl_cor(12)", "yaw": 95.73460978650864, "pitch": -12.713354585943938 }
    ],
    "f1_x_1fl_cor(12)": [
      { "id": "arrow_1797769962654_g9epyc", "to": "f1_x_1fl_cor(11)", "yaw": 72.87233813750724, "pitch": -11.648048416141648 },
      { "id": "arrow_1797769972765_hjt6p2", "to": "f1_k2_100(up)", "yaw": -74.22904947155581, "pitch": -11.361543196379923 },
      { "id": "arrow_1797769991702_qu4jsx", "to": "f1_x_1fl_cor(13)", "yaw": 142.70348999649, "pitch": -21.657184688777345 }
    ],
    "f1_x_1fl_cor(13)": [
      { "id": "arrow_1797770000580_yg8lgm", "to": "f1_x_1fl_cor(12)", "yaw": -85.70773467200415, "pitch": -18.787382227851396 },
      { "id": "arrow_1797771531860_dah3nh", "to": "f1_x_1fl_cor(1)", "pitch": -15.829205656699457, "yaw": 86.14684165029439 }
    ],
    "f1_k2_100(up)": [
      { "id": "arrow_1797770015733_bilfbi", "to": "f1_x_1fl_cor(12)", "yaw": 87.12282306809271, "pitch": -4.863997408797388 },
      { "id": "arrow_1797770024385_plwjtn", "to": "f1_k2_100 (down)", "yaw": -9.440914046529047, "pitch": -22.766732033382862 }
    ],
    "f1_k2_100 (down)": [
      { "id": "arrow_1797770032952_uuiuqt", "to": "f1_k2_100(up)", "yaw": 157.5064517466987, "pitch": 2.362997634333094 }
    ],
    "f2_x_2fl_cor(1)": [
      { "id": "arrow_1797770102252_w9oebz", "to": "f1_x_1fl_cor(1)", "yaw": -91.80796476120052, "pitch": -17.790636621755024 },
      { "id": "arrow_1797770108727_n5pecg", "to": "f3_x_3fl_cor(1)", "yaw": -79.71325714621277, "pitch": -3.8649250745002046 },
      { "id": "arrow_1797770324918_mbr2tn", "to": "f2_p_221", "yaw": -136.7921000576174, "pitch": -6.327724840397244 },
      { "id": "arrow_1797770333404_i6jjul", "to": "f2_x_2fl_cor(2)", "yaw": 96.29891532526855, "pitch": -15.745851436101155 }
    ],
    "f2_x_2fl_cor(2)": [
      { "id": "arrow_1797770349566_3szle1", "to": "f2_p_220", "yaw": -114.5054727147963, "pitch": 3.3306318304961398 },
      { "id": "arrow_1797770354619_1mb9lf", "to": "f2_x_2fl_cor(1)", "yaw": -89.8470502793777, "pitch": -14.088990201033292 },
      { "id": "arrow_1797770363083_6q4w9p", "to": "f2_x_2fl_cor(3)", "yaw": 89.30177771221766, "pitch": -16.02566664815621 },
      { "id": "arrow_1797770568326_z6c6li", "to": "f2_p_218", "yaw": 101.93881020530199, "pitch": -2.3599522845073477 }
    ],
    "f2_x_2fl_cor(3)": [
      { "id": "arrow_1797770589341_1cd4bt", "to": "f2_x_2fl_cor(2)", "yaw": -99.54380656488951, "pitch": -14.256486304233347 },
      { "id": "arrow_1797770596678_q0bisw", "to": "f2_p_217", "yaw": -127.28007506823141, "pitch": -0.4481812817152409 },
      { "id": "arrow_1797770776977_6bg6eq", "to": "f2_x_2fl_cor(4)", "yaw": 84.15846098127172, "pitch": -19.83170963699988 }
    ],
    "f2_p_221": [
      { "id": "arrow_1797770699053_h3ioyy", "to": "f2_x_2fl_cor(1)", "yaw": -129.6608975188002, "pitch": -0.8590674658182357 }
    ],
    "f2_p_220": [
      { "id": "arrow_1797770719841_wrg8if", "to": "f2_x_2fl_cor(2)", "yaw": 127.94971317343708, "pitch": -0.15288238851901384 },
      { "id": "arrow_1797770728321_6k0odd", "to": "f2_x_2fl_cor(1)", "yaw": 7.005224831345137, "pitch": -0.07764929765701542 }
    ],
    "f2_p_218": [
      { "id": "arrow_1797770752245_dxaec0", "to": "f2_x_2fl_cor(2)", "yaw": 4.994562138976233, "pitch": -24.89379550513353 }
    ],
    "f2_p_217": [
      { "id": "arrow_1797770770074_ki13tb", "to": "f2_x_2fl_cor(3)", "yaw": -45.70721792282184, "pitch": -1.1758352620438177 }
    ],
    "f2_x_2fl_cor(4)": [
      { "id": "arrow_1797770794150_a8vxwl", "to": "f2_x_2fl_cor(3)", "yaw": -87.34809292055432, "pitch": -17.77771215878531 },
      { "id": "arrow_1797770808117_x24fio", "to": "f2_p_216", "yaw": -95.99473893613035, "pitch": -3.1523070393172063 },
      { "id": "arrow_1797770832106_lb9yqk", "to": "f2_x_2fl_cor(5)", "yaw": 73.04847373873126, "pitch": -20.301914391109275 }
    ],
    "f2_p_216": [
      { "id": "arrow_1797770820238_3lmscy", "to": "f2_x_2fl_cor(4)", "yaw": 151.48352664191208, "pitch": -8.01845016394794 }
    ],
    "f2_x_2fl_cor(5)": [
      { "id": "arrow_1797770901695_ulog6f", "to": "f2_p_201", "yaw": -80.48498827741825, "pitch": -9.481031480553895 },
      { "id": "arrow_1797770925132_71ykce", "to": "f2_x_2fl_cor(4)", "yaw": -128.99394820046612, "pitch": -10.451473654105179 },
      { "id": "arrow_1797770936979_7q1bxu", "to": "f2_x_2fl_cor(6)", "yaw": 146.425477154985, "pitch": -22.395842665133614 }
    ],
    "f2_x_2fl_cor(6)": [
      { "id": "arrow_1797770956245_c68sy8", "to": "f2_x_2fl_cor(5)", "yaw": -85.08696260413745, "pitch": -13.495975882129926 },
      { "id": "arrow_1797770970713_qj3gm9", "to": "f2_p_203", "yaw": 77.21432630656136, "pitch": -5.583855037518092 },
      { "id": "arrow_1797770978279_47vs3h", "to": "f2_p_212", "yaw": 109.36310789486082, "pitch": -7.323273968300041 },
      { "id": "arrow_1797771009693_h8albp", "to": "f2_x_2fl_cor(7)", "yaw": 92.39969094740835, "pitch": -13.18969685093666 }
    ],
    "f2_p_201": [
      { "id": "arrow_1797771023477_wvwkwc", "to": "f2_x_2fl_cor(5)", "yaw": 54.46002151815188, "pitch": -5.696149444071072 }
    ],
    "f2_p_203": [
      { "id": "arrow_1797771090553_jw0zoj", "to": "f2_x_2fl_cor(6)", "yaw": -112.45257473653147, "pitch": 2.0773750407598244 }
    ],
    "f2_p_212": [
      { "id": "arrow_1797771101650_w57db0", "to": "f2_x_2fl_cor(6)", "yaw": 14.555598808553416, "pitch": 1.3556076743062022 }
    ],
    "f2_x_2fl_cor(7)": [
      { "id": "arrow_1797771121338_mgsaep", "to": "f2_x_2fl_cor(6)", "yaw": -92.64199636204907, "pitch": -15.979524378862003 },
      { "id": "arrow_1797771126824_5xup9z", "to": "f2_p_211", "yaw": -115.7804099169342, "pitch": -7.807804863375675 },
      { "id": "arrow_1797771164839_1pij4r", "to": "f2_p_203", "yaw": -76.20841159821072, "pitch": -9.634781742171178 },
      { "id": "arrow_1797771185775_pai20b", "to": "f2_p_210", "yaw": 115.77200299516707, "pitch": -13.533647505589737 },
      { "id": "arrow_1797771227812_sttqc2", "to": "f2_x_2fl_cor(8)", "yaw": 90.46176814168842, "pitch": -15.424671740933261 }
    ],
    "f2_p_211": [
      { "id": "arrow_1797771138019_vizfqt", "to": "f2_x_2fl_cor(7)", "yaw": 174.3788943856027, "pitch": -1.5421091146654728 }
    ],
    "f2_p_210": [
      { "id": "arrow_1797771207186_znmnuz", "to": "f2_x_2fl_cor(7)", "yaw": -5.309109412426215, "pitch": -6.7320013054007655 }
    ],
    "f2_x_2fl_cor(8)": [
      { "id": "arrow_1797771237468_4tyhwv", "to": "f2_x_2fl_cor(7)", "yaw": -84.71309732217202, "pitch": -14.981330834264966 },
      { "id": "arrow_1797771254969_sbhrtp", "to": "f2_x_2fl_cor(9)", "yaw": 95.39622705970761, "pitch": -16.87079076129647 }
    ],
    "f2_x_2fl_cor(9)": [
      { "id": "arrow_1797771264073_bsdioo", "to": "f2_x_2fl_cor(8)", "yaw": -86.00186127574699, "pitch": -20.901384644644487 },
      { "id": "arrow_1797771272045_k5tybc", "to": "f2_p_209", "yaw": -154.5635856091167, "pitch": -3.8430792741227284 },
      { "id": "arrow_1797771303881_he26au", "to": "f2_p_205", "yaw": -28.15249924143614, "pitch": 1.4277246775940984 },
      { "id": "arrow_1797771354967_o80nne", "to": "f2_x_2fl_cor(10)", "yaw": 91.82747038995791, "pitch": -13.43316808004009 }
    ],
    "f2_p_209": [
      { "id": "arrow_1797771293549_fau5mq", "to": "f2_x_2fl_cor(9)", "yaw": 148.22526953057786, "pitch": -6.930551640631247 }
    ],
    "f2_p_205": [
      { "id": "arrow_1797771343363_p1284d", "to": "f2_x_2fl_cor(9)", "yaw": 123.79899419765964, "pitch": -5.59945154776358 }
    ],
    "f2_x_2fl_cor(10)": [
      { "id": "arrow_1797771372465_s66kqe", "to": "f2_x_2fl_cor(9)", "yaw": -92.83280469210467, "pitch": -15.44437848550388 },
      { "id": "arrow_1797771510970_l6tcvh", "to": "f2_x_2fl_cor(1)", "pitch": -14.9523489006364, "yaw": 79.13055425178082 }
    ],
    "f3_x_3fl_cor(1)": [
      { "id": "arrow_1797771559604_2e2uga", "to": "f2_x_2fl_cor(1)", "pitch": -9.744094299219372, "yaw": 94.08803554315995 },
      { "id": "arrow_1797771567795_frb5eg", "to": "f3_p_308", "pitch": -2.1892606998154895, "yaw": 81.91207708451418 },
      { "id": "arrow_1797771584585_alwsxb", "to": "f3_x_3fl_cor(2)", "pitch": -14.624879330195302, "yaw": -83.49234520777162 }
    ],
    "f3_p_308": [
      { "id": "arrow_1797771576423_hb53u4", "to": "f3_x_3fl_cor(1)", "pitch": -6.42514840151389, "yaw": -92.52484223151038 }
    ],
    "f3_x_3fl_cor(2)": [
      { "id": "arrow_1797771594184_o2o2qf", "to": "f3_x_3fl_cor(1)", "pitch": -10.829597907079206, "yaw": 86.67025024705556 },
      { "id": "arrow_1797771601782_zxxfai", "to": "f3_x_3fl_cor(3)", "pitch": -12.749545825084681, "yaw": -89.5268866331466 },
      { "id": "arrow_1797771633190_8b5pe3", "to": "f3_p_305", "pitch": -3.221797208203114, "yaw": 71.23836533015908 }
    ],
    "f3_x_3fl_cor(3)": [
      { "id": "arrow_1797771613778_tvtgcd", "to": "f3_x_3fl_cor(2)", "pitch": -18.526883361505433, "yaw": -95.31682140707528 },
      { "id": "arrow_1797771676246_twpab7", "to": "f3_x_3fl_cor(4)", "pitch": -17.19882449661861, "yaw": 85.34634045647937 }
    ],
    "f3_p_305": [
      { "id": "arrow_1797771658516_nf3v9m", "to": "f3_x_3fl_cor(2)", "pitch": -1.3716471096546448, "yaw": 73.01959828249464 }
    ],
    "f3_x_3fl_cor(4)": [
      { "id": "arrow_1797771683189_j5ohve", "to": "f3_x_3fl_cor(1)", "pitch": -12.057953814163694, "yaw": 97.67649276255094 },
      { "id": "arrow_1797771696783_k2r9ay", "to": "f3_x_3fl_cor(3)", "pitch": -11.880076715474214, "yaw": -80.38320587076345 }
    ]
  };

  // =========================================================
  // ФОРМИРОВАНИЕ ПУТЕЙ И НАЗВАНИЙ
  // =========================================================

  function makeFile(floor, group, name, customFile) {
    const file = customFile || `${name}.jpg`;
    if (group === "x") {
      return `${PANO_DIR}/coridor/${file}`;
    }
    return `${PANO_DIR}/${FLOORS[floor].dir}/${file}`;
  }

  function makeLabel(group, name) {
    if (group === "x") {
      return `Коридор ${name.replace(/_/g, " ")}`;
    }
    if (group === "p") {
      return `ПИШ ${name}`;
    }
    return `${GROUP_TITLE[group] || group}, ${name}`;
  }

  // =========================================================
  // СОЗДАНИЕ СЦЕН
  // =========================================================

  const scenes = {};
  const sceneMeta = {};

  for (const floor of Object.keys(ROOMS)) {
    for (const group of Object.keys(ROOMS[floor])) {
      for (const [name, x, y, customFile] of ROOMS[floor][group]) {
        const id = `f${floor}_${group}_${name}`;
        scenes[id] = {
          type: "equirectangular",
          panorama: makeFile(floor, group, name, customFile),
          title: `${floor} floor · ${makeLabel(group, name)}`,
          hotSpots: []
        };
        sceneMeta[id] = {
          floor: Number(floor),
          x: x,
          y: y,
          group: group,
          label: makeLabel(group, name)
        };
      }
    }
  }

  // =========================================================
  // ПРОВЕРКА И ФИЛЬТРАЦИЯ СТРЕЛОК
  // =========================================================

  function validateArrows(data) {
    const result = {};
    for (const [fromId, arrows] of Object.entries(data)) {
      if (!scenes[fromId] || !Array.isArray(arrows)) {
        console.warn("Пропущена неизвестная сцена:", fromId);
        continue;
      }
      result[fromId] = [];
      for (const arrow of arrows) {
        if (
          !arrow ||
          typeof arrow.id !== "string" ||
          !scenes[arrow.to] ||
          fromId === arrow.to ||
          !Number.isFinite(arrow.yaw) ||
          !Number.isFinite(arrow.pitch)
        ) {
          console.warn("Пропущена некорректная стрелка:", arrow);
          continue;
        }
        result[fromId].push({
          id: arrow.id,
          to: arrow.to,
          yaw: arrow.yaw,
          pitch: arrow.pitch
        });
      }
      if (result[fromId].length === 0) {
        delete result[fromId];
      }
    }
    return result;
  }

  const arrowData = validateArrows(DEFAULT_ARROWS);

  // =========================================================
  // СОЗДАНИЕ СТРЕЛОК (hotspots)
  // =========================================================

  function buildHotspots() {
    for (const id of Object.keys(scenes)) {
      scenes[id].hotSpots = [];
    }
    for (const [fromId, arrows] of Object.entries(arrowData)) {
      if (!scenes[fromId]) continue;
      for (const arrow of arrows) {
        if (!scenes[arrow.to]) continue;
        scenes[fromId].hotSpots.push({
          id: arrow.id,
          type: "scene",
          text: "Перейти: " + sceneMeta[arrow.to].label,
          sceneId: arrow.to,
          yaw: arrow.yaw,
          pitch: arrow.pitch,
          cssClass: "pnlm-hotspot nav-arrow"
        });
      }
    }
    console.log("Стрелки восстановлены.");
  }

  buildHotspots();

  // =========================================================
  // ПРОВЕРКА PANNELLUM
  // =========================================================

  if (typeof pannellum === "undefined") {
    console.error("Pannellum не загружен!");
    const toast = document.getElementById("toast");
    if (toast) {
      toast.textContent = "Не загрузилась библиотека Pannellum. Проверьте подключение.";
      toast.style.display = "block";
    }
    return;
  }

  // =========================================================
  // ЗАПУСК ПАНОРАМЫ
  // =========================================================

  const viewer = pannellum.viewer("panorama", {
    default: {
      firstScene: FIRST_SCENE,
      sceneFadeDuration: 800,
      autoLoad: true,
      compass: true,
      showControls: true
    },
    scenes: scenes
  });

  // =========================================================
  // СТИЛИ СТРЕЛОК
  // =========================================================

  const styleEl = document.createElement("style");
  styleEl.textContent = `
    .pnlm-hotspot.nav-arrow {
      width: 52px !important;
      height: 52px !important;
      min-width: 52px !important;
      min-height: 52px !important;
      background-color: #2f8fff !important;
      background-image: none !important;
      border: 2px solid #ffffff !important;
      border-radius: 50% !important;
      box-shadow: 0 2px 10px rgba(0,0,0,0.65) !important;
      opacity: 1 !important;
      cursor: pointer !important;
      transition: background-color .15s, box-shadow .15s !important;
    }
    .pnlm-hotspot.nav-arrow::before {
      content: "↑";
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 30px;
      font-weight: bold;
      color: #ffffff;
      line-height: 1;
      pointer-events: none;
      text-shadow: 0 1px 3px rgba(0,0,0,0.4);
    }
    .pnlm-hotspot.nav-arrow:hover {
      background-color: #1a6fdb !important;
      box-shadow: 0 0 20px 4px rgba(47,143,255,0.85) !important;
    }
    @media (max-width: 600px) {
      .pnlm-hotspot.nav-arrow {
        width: 42px !important;
        height: 42px !important;
        min-width: 42px !important;
        min-height: 42px !important;
      }
      .pnlm-hotspot.nav-arrow::before {
        font-size: 24px;
      }
    }
  `;
  document.head.appendChild(styleEl);

  // =========================================================
  // ОБРАБОТКА ОШИБОК
  // =========================================================

  const toast = document.getElementById("toast");

  viewer.on("error", function (msg) {
    const sceneId = viewer.getScene();
    const badPath = scenes[sceneId] ? scenes[sceneId].panorama : "Неизвестный файл";
    if (toast) {
      toast.innerHTML =
        "<b>Ошибка загрузки панорамы!</b><br>" +
        "Проверьте файл:<br>" +
        `<span style="color:#ffd700;font-family:monospace">${badPath}</span>`;
      toast.style.display = "block";
    }
    console.error("Ошибка Pannellum:", msg);
    console.error("Файл:", badPath);
  });

  viewer.on("load", function () {
    if (toast) toast.style.display = "none";
  });

  // =========================================================
  // ЭЛЕМЕНТЫ МИНИ-КАРТЫ
  // =========================================================

  const mmTabs = document.getElementById("mm-tabs");
  const mmImg = document.getElementById("mm-img");
  const mmDots = document.getElementById("mm-dots");
  const mmName = document.getElementById("mm-name");
  const mmBody = document.getElementById("mm-body");

  let currentFloor = 1;

  if (!mmTabs || !mmImg || !mmDots || !mmName || !mmBody) {
    console.error("Не найдены элементы мини-карты. Проверьте HTML.");
    return;
  }

  mmImg.onerror = function () {
    console.error("Не удалось загрузить карту:", this.src);
    if (toast) {
      toast.innerHTML =
        "Не удалось загрузить карту floorа.<br>" +
        `<span style="font-family:monospace">${this.src}</span>`;
      toast.style.display = "block";
    }
  };

  mmImg.onload = function () {
    console.log("Карта загружена:", this.src);
    if (toast) toast.style.display = "none";
  };

  // =========================================================
  // КНОПКИ floorЕЙ
  // =========================================================

  Object.keys(FLOORS).forEach(function (f) {
    const floorNumber = Number(f);
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = floorNumber + " floor";
    button.dataset.floor = floorNumber;
    button.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      showFloor(floorNumber);
      loadFirstCorridor(floorNumber);
    });
    mmTabs.appendChild(button);
  });

  // =========================================================
  // СВОРАЧИВАНИЕ КАРТЫ
  // =========================================================

  const toggleButton = document.createElement("button");
  toggleButton.id = "mm-toggle";
  toggleButton.type = "button";
  toggleButton.textContent = "−";
  toggleButton.title = "Свернуть / развернуть карту";
  toggleButton.addEventListener("click", function (event) {
    event.preventDefault();
    event.stopPropagation();
    const hidden = mmBody.style.display === "none";
    mmBody.style.display = hidden ? "" : "none";
    toggleButton.textContent = hidden ? "−" : "+";
  });
  mmTabs.appendChild(toggleButton);

  // =========================================================
  // ПЕРВЫЙ КОРИДОР floorА
  // =========================================================

  function getFirstCorridorSceneId(floorNumber) {
    const floorData = ROOMS[floorNumber];
    if (!floorData || !floorData.x || !floorData.x.length) return null;
    return `f${floorNumber}_x_${floorData.x[0][0]}`;
  }

  function loadFirstCorridor(floorNumber) {
    const id = getFirstCorridorSceneId(floorNumber);
    if (!id || !scenes[id]) return;
    if (viewer.getScene() === id) {
      highlightActive(id);
      return;
    }
    viewer.loadScene(id);
  }

  // =========================================================
  // КЛАВИАТУРА
  // =========================================================

  function navigateByGroup(step) {
    const currentId = viewer.getScene();
    const meta = sceneMeta[currentId];
    if (!meta) return;
    const list = Object.keys(sceneMeta).filter(id =>
      sceneMeta[id].floor === meta.floor &&
      sceneMeta[id].group === meta.group
    );
    if (list.length < 2) return;
    const idx = list.indexOf(currentId);
    if (idx === -1) return;
    const nextIdx = (idx + step + list.length) % list.length;
    viewer.loadScene(list[nextIdx]);
  }

  document.addEventListener("keydown", function (e) {
    if (
      e.target &&
      (e.target.tagName === "INPUT" ||
        e.target.tagName === "TEXTAREA" ||
        e.target.tagName === "SELECT" ||
        e.target.isContentEditable)
    ) {
      return;
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      navigateByGroup(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      navigateByGroup(1);
    }
  });

  // =========================================================
  // ОТРИСОВКА КАРТЫ floorА
  // =========================================================

  function showFloor(floorNumber) {
    floorNumber = Number(floorNumber);
    if (!FLOORS[floorNumber]) {
      console.error("Неверный номер floorа:", floorNumber);
      return;
    }
    currentFloor = floorNumber;
    mmImg.src = FLOORS[currentFloor].map;
    mmTabs.querySelectorAll("button[data-floor]").forEach(function (button) {
      button.classList.toggle("active", Number(button.dataset.floor) === currentFloor);
    });
    mmDots.innerHTML = "";
    let dotsCount = 0;
    for (const id of Object.keys(sceneMeta)) {
      const meta = sceneMeta[id];
      if (Number(meta.floor) !== currentFloor) continue;
      dotsCount++;
      const dot = document.createElement("span");
      dot.className = `mm-dot c-${meta.group}`;
      dot.dataset.scene = id;
      dot.style.left = (meta.x / MAP_W * 100) + "%";
      dot.style.top = (meta.y / MAP_H * 100) + "%";
      dot.title = meta.label;
      dot.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();
        viewer.loadScene(id);
      });
      dot.addEventListener("mouseenter", function () {
        mmName.textContent = meta.label;
      });
      dot.addEventListener("mouseleave", function () {
        mmName.textContent = "";
      });
      mmDots.appendChild(dot);
    }
    console.log("Точек карты создано:", dotsCount);
    const currentSceneId = viewer.getScene();
    const currentMeta = sceneMeta[currentSceneId];
    if (currentMeta && Number(currentMeta.floor) === currentFloor) {
      mmDots.querySelectorAll(".mm-dot").forEach(function (dot) {
        dot.classList.toggle("active", dot.dataset.scene === currentSceneId);
      });
    }
  }

  // =========================================================
  // ПОДСВЕТКА ТЕКУЩЕЙ ПАНОРАМЫ
  // =========================================================

  function highlightActive(sceneId) {
    const meta = sceneMeta[sceneId];
    if (!meta) return;
    if (Number(meta.floor) !== currentFloor) {
      showFloor(Number(meta.floor));
      return;
    }
    mmDots.querySelectorAll(".mm-dot").forEach(function (dot) {
      dot.classList.toggle("active", dot.dataset.scene === sceneId);
    });
  }

  viewer.on("scenechange", function (sceneId) {
    highlightActive(sceneId);
  });

  // =========================================================
  // ПЕРВЫЙ ЗАПУСК
  // =========================================================

  if (sceneMeta[FIRST_SCENE]) {
    showFloor(sceneMeta[FIRST_SCENE].floor);
  } else {
    showFloor(1);
    console.warn("Стартовая сцена не найдена:", FIRST_SCENE);
  }

  console.log("Инициализация завершена.");
});
