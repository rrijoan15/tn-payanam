/* =========================================================
   TN PAYANAM — Complete Tamil Nadu 38 Districts & Towns Data
   400+ real towns, taluks, hubs, exact approx coordinates,
   Tamil names, spelling aliases, unique destination photos,
   festival calendar, concessions & FAQ data.
   ========================================================= */

(function () {
  'use strict';

  // Format: [name, taName, lat, lng, isHub]
  const DISTRICTS_RAW = [
    {
      name: 'Ariyalur',
      ta: 'அரியலூர்',
      hub: 'Ariyalur',
      towns: [
        ['Ariyalur', 'அரியலூர்', 11.1401, 79.0786, true],
        ['Jayankondam', 'ஜெயங்கொண்டம்', 11.2131, 79.3665, true],
        ['Sendurai', 'செந்துறை', 11.2512, 79.1790, false],
        ['Udayarpalayam', 'உடையார்பாளையம்', 11.1869, 79.2932, false],
        ['Andimadam', 'ஆண்டிமடம்', 11.3358, 79.3738, false],
        ['Thirumanur', 'திருமானூர்', 10.9718, 79.0853, false],
        ['Gangaikondacholapuram', 'கங்கைகொண்டசோழபுரம்', 11.2054, 79.4494, false],
        ['T. Palur', 'டி. பழூர்', 11.0933, 79.4038, false],
        ['Varadarajanpettai', 'வரதராஜன்பேட்டை', 11.2298, 79.3359, false],
        ['Meensurutti', 'மீன்சுருட்டி', 11.2016, 79.4616, false]
      ]
    },
    {
      name: 'Chengalpattu',
      ta: 'செங்கல்பட்டு',
      hub: 'Chengalpattu',
      towns: [
        ['Chengalpattu', 'செங்கல்பட்டு', 12.6939, 79.9757, true],
        ['Tambaram', 'தாம்பரம்', 12.9249, 80.1000, true],
        ['Mahabalipuram', 'மாமல்லபுரம்', 12.6208, 80.1945, true],
        ['Maraimalai Nagar', 'மறைமலை நகர்', 12.7931, 80.0252, false],
        ['Guduvanchery', 'கூடுவாஞ்சேரி', 12.8453, 80.0609, false],
        ['Urapakkam', 'ஊரப்பாக்கம்', 12.8673, 80.0695, false],
        ['Maduranthakam', 'மதுராந்தகம்', 12.5078, 79.8857, false],
        ['Melmaruvathur', 'மேல்மருவத்தூர்', 12.4293, 79.8266, true],
        ['Kelambakkam', 'கேளம்பாக்கம்', 12.7872, 80.2216, false],
        ['Thiruporur', 'திருப்போரூர்', 12.7280, 80.1886, false],
        ['Cheyyur', 'செய்யூர்', 12.3578, 80.0029, false],
        ['Thirukazhukundram', 'திருக்கழுக்குன்றம்', 12.6119, 80.0566, false]
      ]
    },
    {
      name: 'Chennai',
      ta: 'சென்னை',
      hub: 'Chennai',
      towns: [
        ['Chennai', 'சென்னை (CMBT/KCBT)', 13.0827, 80.2707, true],
        ['Koyambedu', 'கோயம்பேடு', 13.0694, 80.1948, true],
        ['Guindy', 'கிண்டி', 13.0067, 80.2206, true],
        ['Adyar', 'அடையாறு', 13.0012, 80.2565, false],
        ['T. Nagar', 'தி. நகர்', 13.0418, 80.2341, false],
        ['Velachery', 'வேளச்சேரி', 12.9815, 80.2180, false],
        ['Sholinganallur', 'சோழிங்கநல்லூர்', 12.9010, 80.2279, false],
        ['Anna Nagar', 'அண்ணா நகர்', 13.0850, 80.2101, false],
        ['Ambattur', 'அம்பத்தூர்', 13.1143, 80.1548, false],
        ['Madhavaram', 'மாதவரம்', 13.1482, 80.2314, true],
        ['Thiruvanmiyur', 'திருவான்மியூர்', 12.9830, 80.2594, false],
        ['Porur', 'போரூர்', 13.0382, 80.1565, false]
      ]
    },
    {
      name: 'Coimbatore',
      ta: 'கோயம்புத்தூர்',
      hub: 'Coimbatore',
      towns: [
        ['Coimbatore', 'கோயம்புத்தூர்', 11.0168, 76.9558, true],
        ['Pollachi', 'பொள்ளாச்சி', 10.6609, 77.0048, true],
        ['Valparai', 'வால்பாறை', 10.3270, 76.9554, false],
        ['Mettupalayam', 'மேட்டுப்பாளையம்', 11.2990, 76.9351, true],
        ['Sulur', 'சூலூர்', 11.0247, 77.1270, false],
        ['Kinathukadavu', 'கிணத்துக்கடவு', 10.8229, 77.0189, false],
        ['Annur', 'அன்னூர்', 11.2319, 77.1058, false],
        ['Karamadai', 'காரமடை', 11.2428, 76.9587, false],
        ['Anaimalai', 'ஆனைமலை', 10.5819, 76.9369, false],
        ['Thondamuthur', 'தொண்டாமுத்தூர்', 10.9907, 76.8434, false],
        ['Madukkarai', 'மதுக்கரை', 10.9037, 76.9602, false],
        ['Perur', 'பேரூர்', 10.9746, 76.9154, false]
      ]
    },
    {
      name: 'Cuddalore',
      ta: 'கடலூர்',
      hub: 'Cuddalore',
      towns: [
        ['Cuddalore', 'கடலூர்', 11.7480, 79.7714, true],
        ['Chidambaram', 'சிதம்பரம்', 11.3992, 79.6935, true],
        ['Neyveli', 'நெய்வேலி', 11.5390, 79.4794, true],
        ['Panruti', 'பண்ருட்டி', 11.7745, 79.5529, true],
        ['Vriddhachalam', 'விருத்தாசலம்', 11.5197, 79.3257, true],
        ['Kattumannarkoil', 'காட்டுமன்னார்கோவில்', 11.2784, 79.5579, false],
        ['Bhuvanagiri', 'புவனகிரி', 11.4452, 79.6499, false],
        ['Kurinjipadi', 'குறிஞ்சிப்பாடி', 11.5637, 79.6054, false],
        ['Tittakudi', 'திட்டக்குடி', 11.4119, 79.1157, false],
        ['Srimushnam', 'ஸ்ரீமுஷ்ணம்', 11.4046, 79.4090, false],
        ['Veppur', 'வேப்பூர்', 11.5553, 79.0977, false]
      ]
    },
    {
      name: 'Dharmapuri',
      ta: 'தருமபுரி',
      hub: 'Dharmapuri',
      towns: [
        ['Dharmapuri', 'தருமபுரி', 12.1211, 78.1582, true],
        ['Harur', 'அரூர்', 12.0493, 78.4770, true],
        ['Palacode', 'பாலக்கோடு', 12.3016, 78.0789, false],
        ['Pennagaram', 'பென்னாகரம்', 12.1282, 77.8935, false],
        ['Hogenakkal', 'ஒகேனக்கல்', 12.1182, 77.7779, false],
        ['Pappireddipatti', 'பாப்பிரெட்டிப்பட்டி', 11.9182, 78.3688, false],
        ['Karimangalam', 'காரிமங்கலம்', 12.3019, 78.2089, false],
        ['Morappur', 'மொரப்பூர்', 12.1243, 78.3746, false],
        ['Nallampalli', 'நல்லம்பள்ளி', 12.0376, 78.1228, false],
        ['Kambainallur', 'கம்பைநல்லூர்', 12.1920, 78.3204, false]
      ]
    },
    {
      name: 'Dindigul',
      ta: 'திண்டுக்கல்',
      hub: 'Dindigul',
      towns: [
        ['Dindigul', 'திண்டுக்கல்', 10.3673, 77.9803, true],
        ['Kodaikanal', 'கொடைக்கானல்', 10.2381, 77.4892, true],
        ['Palani', 'பழனி', 10.4500, 77.5209, true],
        ['Oddanchatram', 'ஒட்டன்சத்திரம்', 10.4832, 77.7524, true],
        ['Batlagundu', 'வத்தலகுண்டு', 10.1650, 77.7615, true],
        ['Natham', 'நத்தம்', 10.2266, 78.2345, false],
        ['Nilakottai', 'நிலக்கோட்டை', 10.1659, 77.8548, false],
        ['Vedasandur', 'வேடசந்தூர்', 10.5268, 77.9498, false],
        ['Athoor', 'ஆத்தூர்', 10.2994, 77.8442, false],
        ['Chinnalapatti', 'சின்னாளபட்டி', 10.2738, 77.9163, false],
        ['Kujiliyamparai', 'குஜிலியம்பாறை', 10.6194, 78.0273, false]
      ]
    },
    {
      name: 'Erode',
      ta: 'ஈரோடு',
      hub: 'Erode',
      towns: [
        ['Erode', 'ஈரோடு', 11.3410, 77.7172, true],
        ['Gobichettipalayam', 'கோபிசெட்டிபாளையம்', 11.4547, 77.4366, true],
        ['Sathyamangalam', 'சத்தியமங்கலம்', 11.5054, 77.2377, true],
        ['Bhavani', 'பவானி', 11.4488, 77.6844, true],
        ['Perundurai', 'பெருந்துறை', 11.2756, 77.5839, true],
        ['Anthiyur', 'அந்தியூர்', 11.5774, 77.5890, false],
        ['Kodumudi', 'கொடுமுடி', 11.0764, 77.8878, false],
        ['Modakkurichi', 'மொடக்குறிச்சி', 11.2587, 77.7689, false],
        ['Thalavadi', 'தாளவாடி', 11.7975, 77.0181, false],
        ['Chennimalai', 'சென்னிமலை', 11.1670, 77.6061, false],
        ['Chithode', 'சித்தோடு', 11.3910, 77.6743, false]
      ]
    },
    {
      name: 'Kallakurichi',
      ta: 'கள்ளக்குறிச்சி',
      hub: 'Kallakurichi',
      towns: [
        ['Kallakurichi', 'கள்ளக்குறிச்சி', 11.7384, 78.9639, true],
        ['Ulundurpet', 'உளுந்தூர்பேட்டை', 11.6908, 79.2912, true],
        ['Tirukoilur', 'திருக்கோவிலூர்', 11.9647, 79.2028, true],
        ['Sankarapuram', 'சங்கராபுரம்', 11.8842, 78.9026, false],
        ['Chinnasalem', 'சின்னசேலம்', 11.6409, 78.8766, false],
        ['Thiyagadurgam', 'தியாகதுருகம்', 11.7418, 79.0761, false],
        ['Kalvarayan Hills', 'கல்வராயன் மலை', 11.8606, 78.6365, false],
        ['Rishivandiyam', 'ரிஷிவந்தியம்', 11.8321, 79.1066, false],
        ['Elavanasur', 'இளவனாசூர்', 11.7204, 79.1904, false],
        ['Manalurpet', 'மணலூர்பேட்டை', 12.0110, 79.0748, false]
      ]
    },
    {
      name: 'Kanchipuram',
      ta: 'காஞ்சிபுரம்',
      hub: 'Kanchipuram',
      towns: [
        ['Kanchipuram', 'காஞ்சிபுரம்', 12.8342, 79.7036, true],
        ['Sriperumbudur', 'ஸ்ரீபெரும்புதூர்', 12.9675, 79.9419, true],
        ['Uthiramerur', 'உத்திரமேரூர்', 12.6164, 79.7544, false],
        ['Walajabad', 'வாலாஜாபாத்', 12.7904, 79.8266, false],
        ['Kundrathur', 'குன்றத்தூர்', 12.9977, 80.0972, false],
        ['Sunguvarchatram', 'சுங்குவார்சத்திரம்', 12.9488, 79.8738, false],
        ['Oragadam', 'ஒரகடம்', 12.8260, 79.9464, false],
        ['Salavakkam', 'சாலவாக்கம்', 12.6656, 79.8659, false],
        ['Poonamallee', 'பூந்தமல்லி', 13.0473, 80.0945, true],
        ['Thirumazhisai', 'திருமழிசை', 13.0522, 80.0623, false]
      ]
    },
    {
      name: 'Kanniyakumari',
      ta: 'கன்னியாகுமரி',
      hub: 'Nagercoil',
      towns: [
        ['Nagercoil', 'நாகர்கோவில்', 8.1833, 77.4119, true],
        ['Kanyakumari', 'கன்னியாகுமரி', 8.0883, 77.5385, true],
        ['Marthandam', 'மார்த்தாண்டம்', 8.3081, 77.2244, true],
        ['Colachel', 'குளச்சல்', 8.1726, 77.2530, false],
        ['Thuckalay', 'தக்கலை', 8.2484, 77.3193, false],
        ['Padmanabhapuram', 'பத்மநாபபுரம்', 8.2504, 77.3267, false],
        ['Kuzhithurai', 'குழித்துறை', 8.3168, 77.2022, false],
        ['Suchindram', 'சுசீந்திரம்', 8.1558, 77.4654, false],
        ['Thiruvattar', 'திருவட்டாறு', 8.3324, 77.2692, false],
        ['Karungal', 'கருங்கல்', 8.2345, 77.2286, false],
        ['Aralvaimozhi', 'ஆரல்வாய்மொழி', 8.2503, 77.5262, false]
      ]
    },
    {
      name: 'Karur',
      ta: 'கரூர்',
      hub: 'Karur',
      towns: [
        ['Karur', 'கரூர்', 10.9601, 78.0766, true],
        ['Kulithalai', 'குளித்தலை', 10.9344, 78.4148, true],
        ['Aravakurichi', 'அரவக்குறிச்சி', 10.7749, 77.9125, false],
        ['Krishnarayapuram', 'கிருஷ்ணராயபுரம்', 10.9585, 78.2683, false],
        ['Pallapatti', 'பள்ளப்பட்டி', 10.7200, 77.8935, false],
        ['Pugalur', 'புகழூர்', 11.0846, 78.0063, false],
        ['Vangal', 'வாங்கல்', 11.0195, 78.1653, false],
        ['Thogamalai', 'தோகைமலை', 10.7268, 78.3965, false],
        ['Velayuthampalayam', 'வேலாயுதம்பாளையம்', 11.0888, 77.9977, false],
        ['Chinnadharapuram', 'சின்னதாராபுரம்', 10.8190, 77.8745, false]
      ]
    },
    {
      name: 'Krishnagiri',
      ta: 'கிருஷ்ணகிரி',
      hub: 'Krishnagiri',
      towns: [
        ['Krishnagiri', 'கிருஷ்ணகிரி', 12.5186, 78.2137, true],
        ['Hosur', 'ஓசூர்', 12.7409, 77.8253, true],
        ['Denkanikottai', 'தென்கனிக்கோட்டை', 12.5250, 77.7850, false],
        ['Bargur', 'பர்கூர்', 12.5401, 78.3563, false],
        ['Pochampalli', 'போச்சம்பள்ளி', 12.3309, 78.3688, false],
        ['Shoolagiri', 'சூளகிரி', 12.6621, 78.0170, false],
        ['Uthangarai', 'ஊத்தங்கரை', 12.2654, 78.5382, false],
        ['Kaveripattinam', 'காவேரிப்பட்டினம்', 12.4258, 78.2144, false],
        ['Kelamangalam', 'கெலமங்கலம்', 12.6085, 77.8548, false],
        ['Anchetty', 'அஞ்செட்டி', 12.3137, 77.7685, false]
      ]
    },
    {
      name: 'Madurai',
      ta: 'மதுரை',
      hub: 'Madurai',
      towns: [
        ['Madurai', 'மதுரை', 9.9252, 78.1198, true],
        ['Melur', 'மேலூர்', 10.0322, 78.3389, true],
        ['Thirumangalam', 'திருமங்கலம்', 9.8213, 77.9885, true],
        ['Usilampatti', 'உசிலம்பட்டி', 9.9652, 77.7897, true],
        ['Vadipatti', 'வாடிப்பட்டி', 10.0886, 77.9593, false],
        ['Alanganallur', 'அலங்காநல்லூர்', 10.0445, 78.0868, false],
        ['Sholavandan', 'சோழவந்தான்', 10.0252, 77.9541, false],
        ['Thiruparankundram', 'திருப்பரங்குன்றம்', 9.8768, 78.0715, false],
        ['Peraiyur', 'பேரையூர்', 9.7267, 77.7905, false],
        ['Kallikudi', 'கள்ளிக்குடி', 9.7082, 77.9327, false],
        ['T. Kallupatti', 'டி. கல்லுப்பட்டி', 9.7224, 77.8535, false],
        ['Mattuthavani', 'மாட்டுத்தாவணி', 9.9467, 78.1558, true]
      ]
    },
    {
      name: 'Mayiladuthurai',
      ta: 'மயிலாடுதுறை',
      hub: 'Mayiladuthurai',
      towns: [
        ['Mayiladuthurai', 'மயிலாடுதுறை', 11.1035, 79.6550, true],
        ['Sirkazhi', 'சீர்காழி', 11.2392, 79.7364, true],
        ['Tharangambadi', 'தரங்கம்பாடி', 11.0285, 79.8529, false],
        ['Kuthalam', 'குத்தாலம்', 11.0647, 79.5564, false],
        ['Vaitheeswarankoil', 'வைத்தீஸ்வரன்கோவில்', 11.1932, 79.7118, false],
        ['Poompuhar', 'பூம்புகார்', 11.1449, 79.8526, false],
        ['Kollidam', 'கொள்ளிடம்', 11.3374, 79.7155, false],
        ['Sembanarkoil', 'செம்பனார்கோவில்', 11.0808, 79.7347, false],
        ['Manalmedu', 'மணல்மேடு', 11.1948, 79.5966, false],
        ['Thiruvengadu', 'திருவெண்காடு', 11.1783, 79.8141, false]
      ]
    },
    {
      name: 'Nagapattinam',
      ta: 'நாகப்பட்டினம்',
      hub: 'Nagapattinam',
      towns: [
        ['Nagapattinam', 'நாகப்பட்டினம்', 10.7672, 79.8449, true],
        ['Velankanni', 'வேளாங்கண்ணி', 10.6819, 79.8437, true],
        ['Nagore', 'நாகூர்', 10.8180, 79.8412, false],
        ['Vedaranyam', 'வேதாரண்யம்', 10.3712, 79.8511, true],
        ['Thirukkuvalai', 'திருக்குவளை', 10.6484, 79.7219, false],
        ['Kilvelur', 'கீழ்வேளூர்', 10.7699, 79.7440, false],
        ['Sikkal', 'சிக்கல்', 10.7604, 79.7939, false],
        ['Thirumarugal', 'திருமருகல்', 10.8712, 79.7224, false],
        ['Thalainayar', 'தலைஞாயிறு', 10.5060, 79.7848, false],
        ['Kodiakkarai', 'கோடியக்கரை', 10.2816, 79.8191, false]
      ]
    },
    {
      name: 'Namakkal',
      ta: 'நாமக்கல்',
      hub: 'Namakkal',
      towns: [
        ['Namakkal', 'நாமக்கல்', 11.2189, 78.1674, true],
        ['Tiruchengode', 'திருச்செங்கோடு', 11.3799, 77.8944, true],
        ['Rasipuram', 'ராசிபுரம்', 11.4563, 78.1704, true],
        ['Paramathi Velur', 'பரமத்தி வேலூர்', 11.1066, 78.0079, true],
        ['Komarapalayam', 'குமாரபாளையம்', 11.4452, 77.7024, false],
        ['Pallipalayam', 'பள்ளிபாளையம்', 11.3638, 77.7524, false],
        ['Sendamangalam', 'சேந்தமங்கலம்', 11.2983, 78.2348, false],
        ['Kolli Hills', 'கொல்லிமலை', 11.2485, 78.3387, false],
        ['Mohanur', 'மோகனூர்', 11.0574, 78.1449, false],
        ['Mallasamudram', 'மல்லசமுத்திரம்', 11.4840, 78.0273, false]
      ]
    },
    {
      name: 'Nilgiris',
      ta: 'நீலகிரி',
      hub: 'Ooty',
      towns: [
        ['Ooty', 'ஊட்டி (உதகமண்டலம்)', 11.4102, 76.6950, true],
        ['Coonoor', 'குன்னூர்', 11.3530, 76.7959, true],
        ['Gudalur', 'கூடலூர்', 11.5030, 76.4917, true],
        ['Kotagiri', 'கோத்தகிரி', 11.4216, 76.8617, true],
        ['Wellington', 'வெலிங்டன்', 11.3663, 76.7834, false],
        ['Masinagudi', 'மசினகுடி', 11.5715, 76.6410, false],
        ['Aruvankadu', 'அரவங்காடு', 11.3688, 76.7528, false],
        ['Devala', 'தேவாலா', 11.4716, 76.3806, false],
        ['Kundah', 'குந்தா', 11.2902, 76.6335, false],
        ['Pandalur', 'பந்தலூர்', 11.4860, 76.3407, false]
      ]
    },
    {
      name: 'Perambalur',
      ta: 'பெரம்பலூர்',
      hub: 'Perambalur',
      towns: [
        ['Perambalur', 'பெரம்பலூர்', 11.2342, 78.8807, true],
        ['Kunnam', 'குன்னம்', 11.2341, 79.0185, false],
        ['Veppanthattai', 'வேப்பந்தட்டை', 11.3266, 78.7989, false],
        ['Alathur', 'ஆலத்தூர்', 11.1235, 78.8780, false],
        ['Padalur', 'பாடலூர்', 11.0954, 78.8315, false],
        ['Labbaikudikadu', 'லப்பைக்குடிகாடு', 11.3476, 78.9585, false],
        ['Arumbavur', 'அரும்பாவூர்', 11.3694, 78.7495, false],
        ['Chettikulam', 'செட்டிகுளம்', 11.1329, 78.7867, false],
        ['Poolambadi', 'பூலாம்பாடி', 11.4044, 78.7185, false],
        ['Siruvachur', 'சிறுவாச்சூர்', 11.2096, 78.8981, false]
      ]
    },
    {
      name: 'Pudukkottai',
      ta: 'புதுக்கோட்டை',
      hub: 'Pudukkottai',
      towns: [
        ['Pudukkottai', 'புதுக்கோட்டை', 10.3833, 78.8001, true],
        ['Aranthangi', 'அறந்தாங்கி', 10.1720, 78.9977, true],
        ['Alangudi', 'ஆலங்குடி', 10.3547, 78.9722, false],
        ['Ponnamaravathi', 'பொன்னமராவதி', 10.2784, 78.5567, false],
        ['Illuppur', 'இலுப்பூர்', 10.5177, 78.6279, false],
        ['Keeranur', 'கீரனூர்', 10.5688, 78.7854, false],
        ['Thirumayam', 'திருமயம்', 10.2449, 78.7541, false],
        ['Viralimalai', 'விராலிமலை', 10.6061, 78.5441, false],
        ['Gandarvakottai', 'கந்தர்வகோட்டை', 10.5801, 79.0108, false],
        ['Avudaiyarkoil', 'ஆவுடையார்கோவில்', 10.0680, 79.0414, false],
        ['Manamelkudi', 'மணமேல்குடி', 10.0480, 79.2392, false]
      ]
    },
    {
      name: 'Ramanathapuram',
      ta: 'இராமநாதபுரம்',
      hub: 'Ramanathapuram',
      towns: [
        ['Ramanathapuram', 'இராமநாதபுரம்', 9.3639, 78.8395, true],
        ['Rameswaram', 'ராமேஸ்வரம்', 9.2876, 79.3129, true],
        ['Paramakudi', 'பரமக்குடி', 9.5463, 78.5898, true],
        ['Kilakarai', 'கீழக்கரை', 9.2314, 78.7851, false],
        ['Mudukulathur', 'முதுகுளத்தூர்', 9.3388, 78.5162, false],
        ['Kamuthi', 'கமுதி', 9.4061, 78.3688, false],
        ['Kadaladi', 'கடலாடி', 9.2101, 78.4770, false],
        ['Mandapam', 'மண்டபம்', 9.2772, 79.1243, false],
        ['Thiruvadanai', 'திருவாடானை', 9.7824, 78.9052, false],
        ['Dhanushkodi', 'தனுஷ்கோடி', 9.1790, 79.4184, false]
      ]
    },
    {
      name: 'Ranipet',
      ta: 'ராணிப்பேட்டை',
      hub: 'Ranipet',
      towns: [
        ['Ranipet', 'ராணிப்பேட்டை', 12.9277, 79.3335, true],
        ['Arcot', 'ஆற்காடு', 12.9051, 79.3193, true],
        ['Arakkonam', 'அரக்கோணம்', 13.0846, 79.6704, true],
        ['Walajapet', 'வாலாஜாபேட்டை', 12.9288, 79.3652, false],
        ['Sholinghur', 'சோளிங்கர்', 13.1180, 79.4181, true],
        ['Kalavai', 'கலவை', 12.7662, 79.4192, false],
        ['Kaveripakkam', 'காவேரிப்பாக்கம்', 12.9059, 79.4619, false],
        ['Timiri', 'திமிரி', 12.8286, 79.3075, false],
        ['Nemili', 'நெமिली', 12.9788, 79.5919, false],
        ['Melvisharam', 'மேல்விஷாரம்', 12.9102, 79.2660, false]
      ]
    },
    {
      name: 'Salem',
      ta: 'சேலம்',
      hub: 'Salem',
      towns: [
        ['Salem', 'சேலம்', 11.6643, 78.1460, true],
        ['Attur', 'ஆத்தூர்', 11.5944, 78.6003, true],
        ['Mettur', 'மேட்டூர்', 11.7863, 77.8008, true],
        ['Yercaud', 'ஏற்காடு', 11.7753, 78.2093, false],
        ['Omalur', 'ஓமலூர்', 11.7418, 78.0422, false],
        ['Edappadi', 'எடப்பாடி', 11.5844, 77.8384, false],
        ['Sankari', 'சங்ககிரி', 11.4773, 77.8689, true],
        ['Vazhapadi', 'வாழப்பாடி', 11.6526, 78.4048, false],
        ['Tharamangalam', 'தாரமங்கலம்', 11.6948, 77.9690, false],
        ['Gangavalli', 'கெங்கவல்லி', 11.4834, 78.6479, false],
        ['Kadayampatti', 'காடையாம்பட்டி', 11.8835, 78.0972, false],
        ['Elampillai', 'இளம்பிள்ளை', 11.6083, 78.0056, false]
      ]
    },
    {
      name: 'Sivaganga',
      ta: 'சிவகங்கை',
      hub: 'Karaikudi',
      towns: [
        ['Sivaganga', 'சிவகங்கை', 9.8433, 78.4809, true],
        ['Karaikudi', 'காரைக்குடி', 10.0731, 78.7802, true],
        ['Devakottai', 'தேவகோட்டை', 9.9462, 78.8213, true],
        ['Manamadurai', 'மானாமதுரை', 9.6929, 78.4581, true],
        ['Tiruppattur', 'திருப்பத்தூர்', 10.1066, 78.5988, false],
        ['Ilayangudi', 'இளையான்குடி', 9.6267, 78.6251, false],
        ['Singampunari', 'சிங்கம்புணரி', 10.2007, 78.4317, false],
        ['Kalayarkoil', 'காளையார்கோவில்', 9.8469, 78.6438, false],
        ['Thirupuvanam', 'திருப்புவனம்', 9.8257, 78.2602, false],
        ['Kottaiyur', 'கோட்டையூர்', 10.1190, 78.8114, false]
      ]
    },
    {
      name: 'Tenkasi',
      ta: 'தென்காசி',
      hub: 'Tenkasi',
      towns: [
        ['Tenkasi', 'தென்காசி', 8.9594, 77.3161, true],
        ['Courtallam', 'குற்றாலம்', 8.9341, 77.2776, false],
        ['Sankarankovil', 'சங்கரன்கோவில்', 9.1704, 77.5335, true],
        ['Shencottai', 'செங்கோட்டை', 8.9737, 77.2478, true],
        ['Kadayanallur', 'கடையநல்லூர்', 9.0769, 77.3489, false],
        ['Alangulam', 'ஆலங்குளம்', 8.8675, 77.4981, false],
        ['Puliyangudi', 'புளியங்குடி', 9.1763, 77.3944, false],
        ['Sivagiri', 'சிவகிரி', 9.3422, 77.4283, false],
        ['Pavoorchatram', 'பாவூர்சத்திரம்', 8.9102, 77.3863, false],
        ['Vasudevanallur', 'வாசுதேவநல்லூர்', 9.2421, 77.4170, false]
      ]
    },
    {
      name: 'Thanjavur',
      ta: 'தஞ்சாவூர்',
      hub: 'Thanjavur',
      towns: [
        ['Thanjavur', 'தஞ்சாவூர்', 10.7870, 79.1378, true],
        ['Kumbakonam', 'கும்பகோணம்', 10.9617, 79.3881, true],
        ['Pattukkottai', 'பட்டுக்கோட்டை', 10.4270, 79.3170, true],
        ['Orathanadu', 'ஒரத்தநாடு', 10.6258, 79.2572, false],
        ['Thiruvaiyaru', 'திருவையாறு', 10.8805, 79.1045, false],
        ['Papanasam', 'பாபநாசம்', 10.9277, 79.2662, false],
        ['Peravurani', 'பேராவூரணி', 10.2932, 79.1904, false],
        ['Adirampattinam', 'அதிராம்பட்டினம்', 10.3358, 79.3792, false],
        ['Thiruvidaimarudur', 'திருவிடைமருதூர்', 10.9963, 79.4508, false],
        ['Vallam', 'வல்லம்', 10.7204, 79.0604, false],
        ['Swamimalai', 'சுவாமிமலை', 10.9575, 79.3279, false]
      ]
    },
    {
      name: 'Theni',
      ta: 'தேனி',
      hub: 'Theni',
      towns: [
        ['Theni', 'தேனி', 10.0104, 77.4768, true],
        ['Periyakulam', 'பெரியகுளம்', 10.1235, 77.5476, true],
        ['Bodinayakanur', 'போடிநாயக்கனூர்', 10.0106, 77.3497, true],
        ['Cumbum', 'கம்பம்', 9.7364, 77.2839, true],
        ['Uthamapalayam', 'உத்தமபாளையம்', 9.8065, 77.3264, false],
        ['Chinnamanur', 'சின்னமனூர்', 9.8390, 77.3812, false],
        ['Andipatti', 'ஆண்டிபட்டி', 10.0029, 77.6194, false],
        ['Gudalur (Theni)', 'கூடலூர் (தேனி)', 9.6790, 77.2537, false],
        ['Kumily', 'குமுளி', 9.6079, 77.1674, false],
        ['Veerapandi', 'வீரபாண்டி', 9.9619, 77.4242, false]
      ]
    },
    {
      name: 'Thoothukudi',
      ta: 'தூத்துக்குடி',
      hub: 'Thoothukudi',
      towns: [
        ['Thoothukudi', 'தூத்துக்குடி', 8.7642, 78.1348, true],
        ['Tiruchendur', 'திருச்செந்தூர்', 8.4946, 78.1219, true],
        ['Kovilpatti', 'கோவில்பட்டி', 9.1731, 77.8689, true],
        ['Sattankulam', 'சாத்தான்குளம்', 8.4426, 77.9114, false],
        ['Srivaikuntam', 'ஸ்ரீவைகுண்டம்', 8.6288, 77.9129, false],
        ['Kayalpattinam', 'காயல்பட்டினம்', 8.5677, 78.1234, false],
        ['Ettayapuram', 'எட்டயபுரம்', 9.1460, 77.9896, false],
        ['Vilathikulam', 'விளாத்திகுளம்', 9.1243, 78.1650, false],
        ['Ottapidaram', 'ஓட்டப்பிடாரம்', 8.9056, 78.0209, false],
        ['Eral', 'ஏரல்', 8.6188, 78.0191, false]
      ]
    },
    {
      name: 'Tiruchirappalli',
      ta: 'திருச்சிராப்பள்ளி',
      hub: 'Trichy',
      towns: [
        ['Trichy', 'திருச்சி', 10.7905, 78.7047, true],
        ['Srirangam', 'ஸ்ரீரங்கம்', 10.8624, 78.6903, true],
        ['Thuraiyur', 'துறையூர்', 11.1489, 78.5961, true],
        ['Manapparai', 'மணப்பாறை', 10.6085, 78.4148, true],
        ['Lalgudi', 'லால்குடி', 10.8732, 78.8170, false],
        ['Musiri', 'முசிறி', 10.9504, 78.4449, false],
        ['Thuvakudi', 'துவாக்குடி', 10.7524, 78.8214, false],
        ['Samayapuram', 'சமயபுரம்', 10.9372, 78.7429, false],
        ['Thottiyam', 'தொட்டியம்', 10.9960, 78.3489, false],
        ['Uppiliyapuram', 'உப்பிலியபுரம்', 11.2588, 78.5284, false],
        ['Manachanallur', 'மண்ணச்சநல்லூர்', 10.9036, 78.7046, false],
        ['Pachamalai', 'பச்சைமலை', 11.2800, 78.6400, false]
      ]
    },
    {
      name: 'Tirunelveli',
      ta: 'திருநெல்வேலி',
      hub: 'Tirunelveli',
      towns: [
        ['Tirunelveli', 'திருநெல்வேலி', 8.7139, 77.7567, true],
        ['Ambasamudram', 'அம்பாசமுத்திரம்', 8.7099, 77.4547, true],
        ['Valliyur', 'வள்ளியூர்', 8.3827, 77.6149, true],
        ['Cheranmahadevi', 'சேரன்மகாதேவி', 8.6852, 77.5625, false],
        ['Nanguneri', 'நாங்குநேரி', 8.4931, 77.6562, false],
        ['Tisaiyanvilai', 'திசையன்விளை', 8.3324, 77.8712, false],
        ['Kalakkad', 'களக்காடு', 8.5142, 77.5476, false],
        ['Radhapuram', 'ராதாபுரம்', 8.2683, 77.6884, false],
        ['Vickramasingapuram', 'விக்கிரமசிங்கபுரம்', 8.7145, 77.3863, false],
        ['Moolakaraipatti', 'மூலைக்கரைப்பட்டி', 8.5082, 77.7438, false],
        ['Palayamkottai', 'பாளையங்கோட்டை', 8.7240, 77.7410, true]
      ]
    },
    {
      name: 'Tirupathur',
      ta: 'திருப்பத்தூர்',
      hub: 'Vaniyambadi',
      towns: [
        ['Tirupathur', 'திருப்பத்தூர்', 12.4950, 78.5678, true],
        ['Vaniyambadi', 'வாணியம்பாடி', 12.6819, 78.6209, true],
        ['Ambur', 'ஆம்பூர்', 12.7904, 78.7166, true],
        ['Jolarpet', 'ஜோலார்பேட்டை', 12.5668, 78.5784, true],
        ['Natrampalli', 'நாட்றம்பள்ளி', 12.5877, 78.5106, false],
        ['Yelagiri', 'ஏலகிரி', 12.5786, 78.6409, false],
        ['Alangayam', 'ஆலங்காயம்', 12.6177, 78.7568, false],
        ['Kandili', 'கந்திலி', 12.4357, 78.5567, false],
        ['Madhanur', 'மாதனூர்', 12.8380, 78.8065, false],
        ['Udayendiram', 'உதயேந்திரம்', 12.6345, 78.5800, false]
      ]
    },
    {
      name: 'Tiruppur',
      ta: 'திருப்பூர்',
      hub: 'Tiruppur',
      towns: [
        ['Tiruppur', 'திருப்பூர்', 11.1085, 77.3411, true],
        ['Udumalpet', 'உடுமலைப்பேட்டை', 10.5881, 77.2478, true],
        ['Palladam', 'பல்லடம்', 10.9912, 77.2856, true],
        ['Dharapuram', 'தாராபுரம்', 10.7383, 77.5326, true],
        ['Kangeyam', 'காங்கேயம்', 11.0056, 77.5614, true],
        ['Avinashi', 'அவிநாசி', 11.1924, 77.2683, true],
        ['Madathukulam', 'மடத்துக்குளம்', 10.5733, 77.3422, false],
        ['Vellakoil', 'வெள்ளகோவில்', 10.9467, 77.7176, false],
        ['Kundadam', 'குண்டடம்', 10.8229, 77.4547, false],
        ['Uthukuli', 'ஊத்துக்குளி', 11.1583, 77.4342, false],
        ['Moolanur', 'மூலனூர்', 10.7931, 77.7077, false],
        ['Amaravathinagar', 'அமராவதிநகர்', 10.4220, 77.2610, false],
        ['Dhali', 'தளி', 10.5060, 77.1520, false]
      ]
    },
    {
      name: 'Tiruvallur',
      ta: 'திருவள்ளூர்',
      hub: 'Tiruvallur',
      towns: [
        ['Tiruvallur', 'திருவள்ளூர்', 13.1432, 79.9082, true],
        ['Avadi', 'ஆவடி', 13.1067, 80.0970, true],
        ['Tiruttani', 'திருத்தணி', 13.1731, 79.6152, true],
        ['Ponneri', 'பொன்னேரி', 13.3372, 80.1945, false],
        ['Gummidipoondi', 'கும்மிடிப்பூண்டி', 13.4063, 80.1112, true],
        ['Uthukottai', 'ஊத்துக்கோட்டை', 13.3358, 79.9022, false],
        ['Thiruvottiyur', 'திருவொற்றியூர்', 13.1643, 80.3001, false],
        ['Red Hills', 'செங்குன்றம்', 13.1922, 80.1846, true],
        ['Minjur', 'மீஞ்சூர்', 13.2752, 80.2624, false],
        ['Pallipattu', 'பள்ளிப்பட்டு', 13.3347, 79.4426, false]
      ]
    },
    {
      name: 'Tiruvannamalai',
      ta: 'திருவண்ணாமலை',
      hub: 'Tiruvannamalai',
      towns: [
        ['Tiruvannamalai', 'திருவண்ணாமலை', 12.2253, 79.0747, true],
        ['Arni', 'ஆரணி', 12.6716, 79.2855, true],
        ['Polur', 'போளூர்', 12.5078, 79.1243, true],
        ['Chengam', 'செங்கம்', 12.3095, 78.7950, false],
        ['Cheyyar', 'செய்யாறு', 12.6606, 79.5409, true],
        ['Vandavasi', 'வந்தவாசி', 12.5048, 79.6061, true],
        ['Kalasapakkam', 'கலசப்பாக்கம்', 12.4167, 79.1045, false],
        ['Kilpennathur', 'கீழ்பென்னாத்தூர்', 12.2484, 79.2251, false],
        ['Jawadhu Hills', 'ஜவ்வாது மலை', 12.5877, 78.8935, false],
        ['Thandrampet', 'தண்டராம்பட்டு', 12.1544, 78.9408, false]
      ]
    },
    {
      name: 'Tiruvarur',
      ta: 'திருவாரூர்',
      hub: 'Tiruvarur',
      towns: [
        ['Tiruvarur', 'திருவாரூர்', 10.7727, 79.6368, true],
        ['Mannargudi', 'மன்னார்குடி', 10.6656, 79.4508, true],
        ['Thiruthuraipoondi', 'திருத்துறைப்பூண்டி', 10.5280, 79.6368, true],
        ['Nannilam', 'நன்னிலம்', 10.8780, 79.6152, false],
        ['Needamangalam', 'நீடாமங்கலம்', 10.7751, 79.4196, false],
        ['Koothanallur', 'கூத்தாநல்லூர்', 10.7136, 79.5145, false],
        ['Valangaiman', 'வலங்கைமான்', 10.8920, 79.3895, false],
        ['Kodavasal', 'குடவாசல்', 10.8725, 79.4902, false],
        ['Muthupet', 'முத்துப்பேட்டை', 10.4024, 79.4966, false],
        ['Thirukoiloor (Koradacheri)', 'கொரடாச்சேரி', 10.7905, 79.5008, false]
      ]
    },
    {
      name: 'Vellore',
      ta: 'வேலூர்',
      hub: 'Vellore',
      towns: [
        ['Vellore', 'வேலூர்', 12.9165, 79.1325, true],
        ['Katpadi', 'காட்பாடி', 12.9716, 79.1382, true],
        ['Gudiyatham', 'குடியாத்தம்', 12.9447, 78.8706, true],
        ['Pernambut', 'பேர்ணாம்பட்டு', 12.9410, 78.7166, false],
        ['Anaicut', 'அணைக்கட்டு', 12.8788, 78.9977, false],
        ['Sripuram', 'ஸ்ரீபுரம் (தங்கக்கோவில்)', 12.8719, 79.0867, false],
        ['Pallikonda', 'பள்ளிகொண்டா', 12.9052, 78.9437, false],
        ['Odugathur', 'ஒடுகத்தூர்', 12.7854, 78.9722, false],
        ['K. V. Kuppam', 'கே.வி. குப்பம்', 12.9682, 78.9585, false],
        ['Sathuvachari', 'சத்துவாச்சாரி', 12.9369, 79.1674, false]
      ]
    },
    {
      name: 'Viluppuram',
      ta: 'விழுப்புரம்',
      hub: 'Viluppuram',
      towns: [
        ['Viluppuram', 'விழுப்புரம்', 11.9401, 79.4861, true],
        ['Tindivanam', 'திண்டிவனம்', 12.2300, 79.6500, true],
        ['Gingee', 'செஞ்சி', 12.2546, 79.4177, true],
        ['Vikravandi', 'விக்கிரவாண்டி', 12.0334, 79.5469, false],
        ['Vanur', 'வானூர்', 12.0258, 79.7224, false],
        ['Kottakuppam', 'கோட்டக்குப்பம்', 11.9693, 79.8398, false],
        ['Marakkanam', 'மரக்காணம்', 12.1930, 79.9462, false],
        ['Thiruvennainallur', 'திருவெண்ணெய்நல்லூர்', 11.8398, 79.3547, false],
        ['Kandachipuram', 'கண்டாச்சிபுரம்', 11.9888, 79.3279, false],
        ['Valavanur', 'வளவனூர்', 11.9228, 79.5890, false]
      ]
    },
    {
      name: 'Virudhunagar',
      ta: 'விருதுநகர்',
      hub: 'Virudhunagar',
      towns: [
        ['Virudhunagar', 'விருதுநகர்', 9.5680, 77.9624, true],
        ['Sivakasi', 'சிவகாசி', 9.4533, 77.8024, true],
        ['Rajapalayam', 'ராஜபாளையம்', 9.4517, 77.5542, true],
        ['Aruppukkottai', 'அருப்புக்கோட்டை', 9.5094, 78.0970, true],
        ['Sattur', 'சாத்தூர்', 9.3524, 77.9219, true],
        ['Srivilliputhur', 'ஸ்ரீவில்லிபுத்தூர்', 9.5089, 77.6327, true],
        ['Watrap', 'வத்திராயிருப்பு', 9.6335, 77.6345, false],
        ['Kariapatti', 'காரியாபட்டி', 9.6716, 78.0968, false],
        ['Thiruthangal', 'திருத்தங்கல்', 9.4832, 77.8108, false],
        ['Vembakottai', 'வெம்பக்கோட்டை', 9.3281, 77.7704, false]
      ]
    }
  ];

  // Fix one typo in Ranipet's Tamil name for Nemili cleanly
  const ranipet = DISTRICTS_RAW.find(d => d.name === 'Ranipet');
  if (ranipet) {
    const nemili = ranipet.towns.find(t => t[0] === 'Nemili');
    if (nemili) nemili[1] = 'நெமிலி';
  }

  // Build flat lookup array + district map
  const ALL_TOWNS = [];
  const TOWN_BY_KEY = {};
  const DISTRICT_MAP = {};

  DISTRICTS_RAW.forEach(d => {
    DISTRICT_MAP[d.name] = {
      name: d.name,
      ta: d.ta,
      hub: d.hub,
      towns: []
    };
    d.towns.forEach(([name, ta, lat, lng, isHub]) => {
      const obj = {
        name,
        ta,
        district: d.name,
        districtTa: d.ta,
        lat,
        lng,
        isHub: Boolean(isHub),
        nearestHub: isHub ? name : d.hub,
        label: `${name}, ${d.name}`
      };
      ALL_TOWNS.push(obj);
      DISTRICT_MAP[d.name].towns.push(obj);
      TOWN_BY_KEY[name.toLowerCase()] = obj;
    });
  });

  // Spelling aliases & Tamil / Tanglish nicknames
  const ALIASES = {
    'udumalaipettai': 'udumalpet',
    'udumalaipet': 'udumalpet',
    'udt': 'udumalpet',
    'உடுமலை': 'udumalpet',
    'உடுமலைப்பேட்டை': 'udumalpet',
    'kovai': 'coimbatore',
    'cbe': 'coimbatore',
    'coimbature': 'coimbatore',
    'கோவை': 'coimbatore',
    'கோயம்புத்தூர்': 'coimbatore',
    'tiruchirappalli': 'trichy',
    'tiruchirapalli': 'trichy',
    'trichinopoly': 'trichy',
    'திருச்சி': 'trichy',
    'திருச்சிராப்பள்ளி': 'trichy',
    'madras': 'chennai',
    'chn': 'chennai',
    'maa': 'chennai',
    'சென்னை': 'chennai',
    'cmbt': 'koyambedu',
    'mdu': 'madurai',
    'மதுரை': 'madurai',
    'tanjore': 'thanjavur',
    'தஞ்சாவூர்': 'thanjavur',
    'தஞ்சை': 'thanjavur',
    'nellai': 'tirunelveli',
    'திருநெல்வேலி': 'tirunelveli',
    'tuticorin': 'thoothukudi',
    'தூத்துக்குடி': 'thoothukudi',
    'kanyakumary': 'kanyakumari',
    'cape comorin': 'kanyakumari',
    'கன்னியாகுமரி': 'kanyakumari',
    'udhagamandalam': 'ooty',
    'otacamund': 'ooty',
    'ஊட்டி': 'ooty',
    'உதகமண்டலம்': 'ooty',
    'kodai': 'kodaikanal',
    'கொடைக்கானல்': 'kodaikanal',
    'பொள்ளாச்சி': 'pollachi',
    'வால்பாறை': 'valparai',
    'பல்லடம்': 'palladam',
    'தாராபுரம்': 'dharapuram',
    'திருப்பூர்': 'tiruppur',
    'tirupur': 'tiruppur',
    'சேலம்': 'salem',
    'ஈரோடு': 'erode',
    'வேலூர்': 'vellore',
    'ராமேஸ்வரம்': 'rameswaram',
    'rameshwaram': 'rameswaram',
    'மாமல்லபுரம்': 'mahabalipuram',
    'mamallapuram': 'mahabalipuram',
    'குற்றாலம்': 'courtallam',
    'kutralam': 'courtallam',
    'பழனி': 'palani',
    'சிதம்பரம்': 'chidambaram',
    'நாகர்கோவில்': 'nagercoil',
    'கும்பகோணம்': 'kumbakonam',
    'தென்காசி': 'tenkasi',
    'ஓசூர்': 'hosur',
    'மேட்டுப்பாளையம்': 'mettupalayam',
    'காஞ்சிபுரம்': 'kanchipuram',
    'கரூர்': 'karur',
    'திண்டுக்கல்': 'dindigul',
    'நாமக்கல்': 'namakkal',
    'காரைக்குடி': 'karaikudi',
    'சிவகாசி': 'sivakasi',
    'திருவண்ணாமலை': 'tiruvannamalai',
    'தேனி': 'theni',
    'விழுப்புரம்': 'viluppuram',
    'கடலூர்': 'cuddalore'
  };

  function resolveTown(input) {
    if (!input) return null;
    if (typeof input === 'object' && input.name && TOWN_BY_KEY[input.name.toLowerCase()]) {
      return TOWN_BY_KEY[input.name.toLowerCase()];
    }
    let clean = String(input).trim().toLowerCase();
    // If formatted like "Udumalpet, Tiruppur"
    if (clean.includes(',')) {
      clean = clean.split(',')[0].trim();
    }
    if (TOWN_BY_KEY[clean]) return TOWN_BY_KEY[clean];
    if (ALIASES[clean] && TOWN_BY_KEY[ALIASES[clean]]) return TOWN_BY_KEY[ALIASES[clean]];

    // Fuzzy substring search
    const exactTa = ALL_TOWNS.find(t => t.ta.toLowerCase() === clean);
    if (exactTa) return exactTa;
    const prefix = ALL_TOWNS.find(t => t.name.toLowerCase().startsWith(clean));
    if (prefix) return prefix;
    const partial = ALL_TOWNS.find(t => t.name.toLowerCase().includes(clean) || t.ta.toLowerCase().includes(clean));
    return partial || null;
  }

  function findTownsInText(text) {
    const lower = String(text || '').toLowerCase();
    const matches = [];
    const seen = new Set();

    // Check aliases first (longer strings first)
    Object.keys(ALIASES).sort((a, b) => b.length - a.length).forEach(alias => {
      const idx = lower.indexOf(alias);
      if (idx !== -1) {
        const target = TOWN_BY_KEY[ALIASES[alias]];
        if (target && !seen.has(target.name)) {
          // Avoid matching short 3-letter aliases inside unrelated English words
          if (/^[a-z]{1,3}$/.test(alias)) {
            const re = new RegExp('\\b' + alias + '\\b', 'i');
            if (!re.test(lower)) return;
          }
          seen.add(target.name);
          matches.push({ town: target, index: idx });
        }
      }
    });

    // Check town names (longer first)
    const sortedTowns = [...ALL_TOWNS].sort((a, b) => b.name.length - a.name.length);
    sortedTowns.forEach(t => {
      if (seen.has(t.name)) return;
      const n = t.name.toLowerCase();
      if (n.length < 4) return;
      const re = new RegExp('\\b' + n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
      const m = lower.match(re);
      if (m) {
        seen.add(t.name);
        matches.push({ town: t, index: m.index });
      }
    });

    return matches.sort((a, b) => a.index - b.index).map(m => m.town);
  }

  // Popular Town Chips (exact required list)
  const POPULAR_CHIPS = [
    'Udumalpet', 'Pollachi', 'Madurai', 'Trichy', 'Salem',
    'Thanjavur', 'Kanyakumari', 'Coimbatore', 'Chennai'
  ];

  // Popular Route Photo Cards — EVERY SINGLE PLACE HAS ITS OWN UNIQUE REAL PHOTO (ZERO DUPLICATES!)
  const POPULAR_ROUTES = [
    {
      from: 'Coimbatore',
      to: 'Chennai',
      tag: 'Most Booked',
      taTag: 'அதிகம் பதிவு செய்யப்பட்டவை',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Marina_Beach,_Chennai,_Tamil_Nadu.JPG?width=800',
      caption: 'Marina Beach & IT Corridor — NH-544 & NH-48',
      alt: 'Marina Beach Chennai'
    },
    {
      from: 'Udumalpet',
      to: 'Madurai',
      tag: 'Temple Express',
      taTag: 'கோவில் எக்ஸ்பிரஸ்',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Meenakshi_Amman_Temple,_Madurai.jpg?width=800',
      caption: 'Meenakshi Amman Temple via Palani & Dindigul',
      alt: 'Meenakshi Amman Temple Madurai'
    },
    {
      from: 'Chennai',
      to: 'Coimbatore',
      tag: 'Overnight Volvo',
      taTag: 'இரவு வோல்வோ',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Adiyogi-_Coimbatore.jpg?width=800',
      caption: 'Adiyogi & Manchester of South India',
      alt: 'Adiyogi Coimbatore'
    },
    {
      from: 'Coimbatore',
      to: 'Pollachi',
      tag: 'Scenic Ghats',
      taTag: 'இயற்கை வழி',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lush_Green_Pollachi.jpg?width=800',
      caption: 'Coconut Groves & Anamalai Gateway',
      alt: 'Lush Green Pollachi'
    },
    {
      from: 'Pollachi',
      to: 'Udumalpet',
      tag: 'Local Classic',
      taTag: 'உள்ளூர் சிறப்பு',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Amaravathi_Dam.jpg?width=800',
      caption: 'Amaravathi Dam & Thirumoorthy Foothills',
      alt: 'Amaravathi Dam Udumalpet'
    },
    {
      from: 'Pollachi',
      to: 'Valparai',
      tag: '40 Hairpin Bends',
      taTag: '40 கொண்டை ஊசி வளைவுகள்',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Panoramic_View_in_Valparai.jpg?width=800',
      caption: 'Misty Tea Estates & Sholayar Hills',
      alt: 'Valparai Tea Estates'
    },
    {
      from: 'Madurai',
      to: 'Trichy',
      tag: 'Central Hub',
      taTag: 'மத்திய இணைப்பு',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Trichy_mallai_kottai_-_The_ROCKFORT.jpg?width=800',
      caption: 'Rockfort & Srirangam via NH-38',
      alt: 'Trichy Rockfort'
    },
    {
      from: 'Chennai',
      to: 'Salem',
      tag: 'Hill Gateway',
      taTag: 'மலை வாசஸ்தலம்',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yercaud_lake.jpg?width=800',
      caption: 'Yercaud & Shevaroy Hills Connector',
      alt: 'Yercaud Lake Salem'
    },
    {
      from: 'Trichy',
      to: 'Thanjavur',
      tag: 'Chola Heritage',
      taTag: 'சோழர் பாரம்பரியம்',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Brihadeeswarar_Temple,_Thanjavur.JPG?width=800',
      caption: 'UNESCO Brihadeeswarar Big Temple',
      alt: 'Brihadeeswarar Temple Thanjavur'
    },
    {
      from: 'Madurai',
      to: 'Kanyakumari',
      tag: 'Ocean Tip',
      taTag: 'தென்முனை',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vivekananda_Rock_-_Kanyakumari.JPG?width=800',
      caption: 'Vivekananda Rock & Sunrise Point',
      alt: 'Vivekananda Rock Kanyakumari'
    },
    {
      from: 'Madurai',
      to: 'Rameswaram',
      tag: 'Island Drive',
      taTag: 'தீவுப் பயணம்',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pamban_bridge_near_rameshwaram.JPG?width=800',
      caption: 'Iconic Pamban Bridge Crossing',
      alt: 'Pamban Bridge Rameswaram'
    },
    {
      from: 'Mettupalayam',
      to: 'Ooty',
      tag: 'Nilgiris Queen',
      taTag: 'மலைகளின் ராணி',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ooty_lake.jpg?width=800',
      caption: 'Botanical Gardens & Nilgiri Lake',
      alt: 'Ooty Lake'
    },
    {
      from: 'Dindigul',
      to: 'Kodaikanal',
      tag: 'Cool Escape',
      taTag: 'குளிர் மலைப்பயணம்',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kodaikanal_Lake,_Tamil_Nadu,_India.jpg?width=800',
      caption: 'Princess of Hill Stations — Kodai Lake',
      alt: 'Kodaikanal Lake'
    },
    {
      from: 'Madurai',
      to: 'Tirunelveli',
      tag: 'NH-44 Fast',
      taTag: 'NH-44 வேக வழி',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tirunelveli_Nellaiappar_Temple_1.jpg?width=800',
      caption: 'Nellaiappar Temple & Halwa City',
      alt: 'Nellaiappar Temple Tirunelveli'
    },
    {
      from: 'Tirunelveli',
      to: 'Courtallam',
      tag: 'Falls Special',
      taTag: 'அருவி சிறப்பு',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Courtallam.jpg?width=800',
      caption: 'Spa of South India — Main Falls',
      alt: 'Courtallam Waterfalls'
    },
    {
      from: 'Chennai',
      to: 'Vellore',
      tag: 'Fort Express',
      taTag: 'கோட்டை எக்ஸ்பிரஸ்',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vellore_Fort.jpg?width=800',
      caption: '16th Century Vellore Fort & CMC',
      alt: 'Vellore Fort'
    },
    {
      from: 'Chennai',
      to: 'Mahabalipuram',
      tag: 'ECR Coastal',
      taTag: 'கிழக்கு கடற்கரை',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mahabalipuram_-_Shore_Temple.jpg?width=800',
      caption: 'UNESCO Pallava Shore Temple on ECR',
      alt: 'Shore Temple Mahabalipuram'
    }
  ];

  // Festival Calendar
  const FESTIVALS = [
    {
      name: 'Pongal & Jallikattu',
      ta: 'பொங்கல் & ஜல்லிக்கட்டு',
      date: 'January 14–17',
      crowd: 'EXTREME',
      tip: 'Book 30 days ahead! Chennai→Madurai/Tirunelveli/Coimbatore buses run full with +40–80% private surge fares.',
      reminder: '2027-01-01'
    },
    {
      name: 'Thai Poosam',
      ta: 'தைப்பூசம்',
      date: 'January / February',
      crowd: 'HIGH',
      tip: 'Heavy rush toward Palani, Tiruchendur, Swamimalai & Pazhamudircholai. Special TNSTC buses operate from all districts.',
      reminder: '2027-01-18'
    },
    {
      name: 'Chithirai Festival (Madurai)',
      ta: 'சித்திரைத் திருவிழா',
      date: 'April',
      crowd: 'HIGH',
      tip: 'Book early for Madurai & Kallazhagar routes. Extra night services run via Trichy, Dindigul & Virudhunagar.',
      reminder: '2027-04-01'
    },
    {
      name: 'Summer Hill Station Season',
      ta: 'கோடை கால மலைப் பயணம்',
      date: 'April 15 – May 31',
      crowd: 'HIGH',
      tip: 'Ooty, Kodaikanal, Valparai & Yercaud e-pass/parking may apply. Morning TNSTC mountain buses fill quickly.',
      reminder: '2027-04-10'
    },
    {
      name: 'Ayudha Pooja & Vijayadashami',
      ta: 'ஆயுத பூஜை & விஜயதசமி',
      date: 'October',
      crowd: 'HIGH',
      tip: 'Long weekend exodus from Chennai & Coimbatore. Reserve return tickets before onward journey.',
      reminder: '2027-09-25'
    },
    {
      name: 'Deepavali Mega Rush',
      ta: 'தீபாவளி சிறப்புப் பேருந்துகள்',
      date: 'October / November',
      crowd: 'EXTREME',
      tip: 'Busiest travel week in Tamil Nadu! Special SETC/TNSTC depots open at KCBT, Tambaram, Poonamallee & Madhavaram.',
      reminder: '2027-10-15'
    },
    {
      name: 'Karthigai Deepam (Tiruvannamalai)',
      ta: 'கார்த்திகை தீபம்',
      date: 'November / December',
      crowd: 'EXTREME',
      tip: 'Over 2,500+ special buses run to Tiruvannamalai. Park outside town limits and use shuttle buses.',
      reminder: '2027-11-10'
    },
    {
      name: 'Christmas & New Year Week',
      ta: 'கிறிஸ்துமஸ் & புத்தாண்டு',
      date: 'December 23 – Jan 2',
      crowd: 'HIGH',
      tip: 'Velankanni, Kanyakumari, Ooty & ECR see peak demand. Expect higher private sleeper fares.',
      reminder: '2026-12-20'
    }
  ];

  // Concessions Info
  const WOMEN_FREE_INFO = [
    'Under the Tamil Nadu Government <strong>Vidiyal Payanam (Magalir Vidiyal)</strong> scheme, all women, school/college girls, transgender persons, and persons with disabilities (with escort where eligible) can travel <strong>FREE</strong> in government ordinary white-board / pink-striped city and town buses.',
    'Applies to all <strong>TNSTC ordinary town buses</strong> (up to ~30 km standard city/town service limits) across all 38 districts, including Udumalpet, Pollachi, Coimbatore, Madurai, Trichy, Salem, and Chennai (MTC ordinary).',
    'Does <strong>not</strong> apply to Express, Deluxe, Ultra-Deluxe, AC, or SETC long-distance buses.',
    'No prior registration or ticket booking needed — simply board and collect a zero-fare pink ticket from the conductor.'
  ];

  const STUDENT_CONCESSION_INFO = [
    '<strong>Government & Aided School Students:</strong> 100% Free bus pass issued through schools for travel between home and school on TNSTC/MTC buses.',
    '<strong>College & Polytechnic Students:</strong> Heavily subsidized monthly/annual bus passes (up to 50% concession on eligible routes) via institution endorsement.',
    '<strong>Required Documents:</strong> Bonafide certificate from school/college, Passport-size photo, Student ID card, and Aadhaar/address proof.',
    '<strong>Renewal:</strong> Passes are renewed each academic year at your respective TNSTC depot counter.'
  ];

  // Help / FAQ Data
  const FAQS = [
    {
      q: 'Are the timings and fares shown in TN PAYANAM exact live values?',
      a: 'No. Because this is a pure frontend portfolio project (HTML, CSS, JS on GitHub Pages with no backend), sample timings, fares, halts, and tolls are realistic estimates marked as "approx". Always check the official booking site when you click Book Now.'
    },
    {
      q: 'How does Book Now work?',
      a: 'Clicking redBus, AbhiBus, or TNSTC opens the official booking portal in a new tab with your From town, To town, and Travel Date pre-filled so you can select real-time seats and pay securely there.'
    },
    {
      q: 'Why does a small town show a connecting bus via a nearby hub?',
      a: 'Many smaller taluks and villages do not have direct long-distance AC sleepers. In that case, TN PAYANAM automatically shows the nearest major bus stand (hub) plus connecting TNSTC buses so you never hit a blank screen.'
    },
    {
      q: 'Does Payani AI understand Tamil and Tanglish?',
      a: 'Yes! You can type or speak in Tamil (தமிழ்), English, or Tanglish (e.g., "Madurai la irundhu Trichy ku night AC bus under 900"). It parses your request, updates the search, map, and weather automatically, and replies in the same language.'
    },
    {
      q: 'What happens to my Payani AI chat history when I log out?',
      a: 'For privacy, logging out completely deletes your Payani AI chat history from both memory and localStorage. The next login always starts fresh and empty.'
    },
    {
      q: 'How does destination weather work for small towns like Udumalpet?',
      a: 'We call the free Open-Meteo API using each town’s own latitude and longitude coordinates — never silently falling back to Chennai weather.'
    }
  ];

  // Expose globally
  window.TN_DATA = {
    DISTRICTS: DISTRICTS_RAW,
    DISTRICT_MAP,
    ALL_TOWNS,
    TOWN_BY_KEY,
    ALIASES,
    POPULAR_CHIPS,
    POPULAR_ROUTES,
    FESTIVALS,
    WOMEN_FREE_INFO,
    STUDENT_CONCESSION_INFO,
    FAQS,
    resolveTown,
    findTownsInText
  };
})();
