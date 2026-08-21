export const ALL_INDIAN_STATES_AND_UTS = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi (NCT)',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry'
];

export const DISTRICTS_BY_STATE: Record<string, string[]> = {
  'Karnataka': [
    'Bengaluru Urban', 'Bengaluru Rural', 'Mysuru', 'Mangaluru (Dakshina Kannada)', 'Hubballi-Dharwad', 'Belagavi', 'Kalaburagi', 'Shivamogga', 'Tumakuru', 'Udupi', 'Ballari', 'Bagalkote', 'Bidar', 'Chamarajanagar', 'Chikkaballapura', 'Chikkamagaluru', 'Chitradurga', 'Davanagere', 'Gadag', 'Hassan', 'Haveri', 'Kodagu (Madikeri)', 'Kolar', 'Koppal', 'Mandya', 'Raichur', 'Ramanagara', 'Uttara Kannada (Karwar)', 'Vijayapura', 'Yadgir', 'Vijayanagara'
  ],
  'Maharashtra': [
    'Mumbai City', 'Mumbai Suburban', 'Pune', 'Nagpur', 'Thane', 'Nashik', 'Chhatrapati Sambhajinagar (Aurangabad)', 'Solapur', 'Kolhapur', 'Ahmednagar', 'Akola', 'Amravati', 'Beed', 'Bhandara', 'Buldhana', 'Chandrapur', 'Dhule', 'Gadchiroli', 'Gondia', 'Hingoli', 'Jalgaon', 'Jalna', 'Latur', 'Nanded', 'Nandurbar', 'Dharashiv (Osmanabad)', 'Palghar', 'Parbhani', 'Raigad', 'Ratnagiri', 'Sangli', 'Satara', 'Sindhudurg', 'Wardha', 'Washim', 'Yavatmal'
  ],
  'Uttar Pradesh': [
    'Lucknow', 'Varanasi', 'Kanpur Nagar', 'Agra', 'Prayagraj (Allahabad)', 'Gautam Buddha Nagar (Noida)', 'Ghaziabad', 'Gorakhpur', 'Meerut', 'Aligarh', 'Bareilly', 'Moradabad', 'Saharanpur', 'Ayodhya', 'Mathura', 'Jhansi', 'Muzaffarnagar', 'Firozabad', 'Budaun', 'Rampur', 'Shahjahanpur', 'Farrukhabad', 'Azamgarh', 'Ballia', 'Basti', 'Deoria', 'Etawah', 'Ghazipur', 'Gonda', 'Jaunpur', 'Mirzapur', 'Sitapur', 'Unnao', 'Sultanpur', 'Hardoi', 'Lakhimpur Kheri', 'Banda', 'Rae Bareli', 'Amethi', 'Barabanki', 'Mau', 'Bijnor', 'Bulandshahr', 'Etah', 'Mainpuri'
  ],
  'Tamil Nadu': [
    'Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli', 'Vellore', 'Erode', 'Thoothukudi', 'Thanjavur', 'Dindigul', 'Kanchipuram', 'Tiruvallur', 'Cuddalore', 'Karur', 'Nagapattinam', 'Namakkal', 'Nilgiris (Ooty)', 'Pudukkottai', 'Ramanathapuram', 'Sivaganga', 'Tiruppur', 'Tiruvannamalai', 'Tiruvarur', 'Krishnagiri', 'Kanyakumari', 'Ariyalur', 'Perambalur', 'Ranipet', 'Tenkasi', 'Tirupathur', 'Chengalpattu', 'Kallakurichi', 'Mayiladuthurai'
  ],
  'Telangana': [
    'Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar', 'Rangareddy', 'Khammam', 'Medak', 'Nalgonda', 'Mahabubnagar', 'Adilabad', 'Bhadradri Kothagudem', 'Jagtial', 'Jangaon', 'Jayashankar Bhupalpally', 'Jogulamba Gadwal', 'Kamareddy', 'Komaram Bheem Asifabad', 'Mahabubabad', 'Mancherial', 'Medchal-Malkajgiri', 'Mulugu', 'Nagarkurnool', 'Narayanpet', 'Nirmal', 'Peddapalli', 'Rajanna Sircilla', 'Siddipet', 'Suryapet', 'Vikarabad', 'Wanaparthy', 'Yadadri Bhuvanagiri'
  ],
  'Delhi (NCT)': [
    'New Delhi', 'North Delhi', 'South Delhi', 'East Delhi', 'West Delhi', 'Central Delhi', 'North East Delhi', 'North West Delhi', 'South East Delhi', 'South West Delhi', 'Shahdara'
  ],
  'Bihar': [
    'Patna', 'Gaya', 'Muzaffarpur', 'Bhagalpur', 'Darbhanga', 'Purnea', 'Rohtas', 'Saran (Chhapra)', 'Samastipur', 'Begusarai', 'Vaishali (Hajipur)', 'Munger', 'Nalanda (Bihar Sharif)', 'Bhojpur (Arrah)', 'West Champaran (Bettiah)', 'East Champaran (Motihari)', 'Araria', 'Aurangabad', 'Banka', 'Buxar', 'Gopalganj', 'Jamui', 'Jehanabad', 'Kaimur', 'Katihar', 'Khagaria', 'Kishanganj', 'Lakhisarai', 'Madhepura', 'Madhubani', 'Nawada', 'Saharsa', 'Sitamarhi', 'Siwan', 'Supaul'
  ],
  'Gujarat': [
    'Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar', 'Junagadh', 'Gandhinagar', 'Anand', 'Bharuch', 'Kutch (Bhuj)', 'Mehsana', 'Navsari', 'Patan', 'Porbandar', 'Amreli', 'Banaskantha (Palanpur)', 'Dahod', 'Dang (Ahwa)', 'Devbhumi Dwarka', 'Gir Somnath', 'Kheda (Nadiad)', 'Mahisagar', 'Morbi', 'Narmada (Rajpipla)', 'Panchmahal (Godhra)', 'Sabarkantha (Himmatnagar)', 'Tapi (Vyara)', 'Valsad'
  ],
  'Kerala': [
    'Thiruvananthapuram', 'Ernakulam (Kochi)', 'Kozhikode', 'Thrissur', 'Kollam', 'Kannur', 'Alappuzha', 'Kottayam', 'Palakkad', 'Malappuram', 'Idukki', 'Kasaragod', 'Pathanamthitta', 'Wayanad'
  ],
  'West Bengal': [
    'Kolkata', 'Howrah', 'Darjeeling', 'North 24 Parganas', 'South 24 Parganas', 'Hooghly', 'Paschim Medinipur', 'Purba Medinipur', 'Paschim Bardhaman (Asansol)', 'Purba Bardhaman', 'Murshidabad', 'Nadia', 'Malda', 'Jalpaiguri', 'Cooch Behar', 'Bankura', 'Birbhum', 'Purulia', 'Dakshin Dinajpur', 'Uttar Dinajpur', 'Kalimpong', 'Jhargram', 'Alipurduar'
  ],
  'Rajasthan': [
    'Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer', 'Bikaner', 'Bhilwara', 'Alwar', 'Bharatpur', 'Sikar', 'Pali', 'Barmer', 'Chittorgarh', 'Churu', 'Dungarpur', 'Hanumangarh', 'Jaisalmer', 'Jalore', 'Jhalawar', 'Jhunjhunu', 'Nagaur', 'Pratapgarh', 'Rajsamand', 'Sawai Madhopur', 'Sri Ganganagar', 'Sirohi', 'Tonk'
  ],
  'Madhya Pradesh': [
    'Bhopal', 'Indore', 'Gwalior', 'Jabalpur', 'Ujjain', 'Sagar', 'Satna', 'Rewa', 'Ratlam', 'Chhindwara', 'Chhatarpur', 'Damoh', 'Datia', 'Dewas', 'Dhar', 'Guna', 'Hoshangabad (Narmadapuram)', 'Katni', 'Khargone', 'Mandsaur', 'Morena', 'Neemuch', 'Sehore', 'Seoni', 'Shahdol', 'Shivpuri', 'Vidisha'
  ],
  'Andhra Pradesh': [
    'Visakhapatnam', 'Vijayawada (NTR)', 'Guntur', 'Tirupati', 'Kakinada', 'Nellore (SPSR Nellore)', 'Kurnool', 'Ananthapuramu', 'Kadapa (YSR)', 'Eloru', 'East Godavari (Rajahmundry)', 'West Godavari (Bhimavaram)', 'Vizianagaram', 'Srikakulam', 'Prakasam (Ongole)', 'Chittoor', 'Anakapalli', 'Bapatla', 'Nandyal', 'Palnadu', 'Sri Sathya Sai'
  ],
  'Punjab': [
    'Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda', 'Mohali (SAS Nagar)', 'Hoshiarpur', 'Pathankot', 'Gurdaspur', 'Firozpur', 'Faridkot', 'Fatehgarh Sahib', 'Fazilka', 'Kapurthala', 'Mansa', 'Moga', 'Muktsar', 'Sangrur', 'Tarn Taran', 'Barnala', 'Malerkotla'
  ],
  'Haryana': [
    'Gurugram (Gurgaon)', 'Faridabad', 'Panipat', 'Ambala', 'Hisar', 'Karnal', 'Rohtak', 'Sonipat', 'Yamunanagar', 'Panchkula', 'Bhiwani', 'Charkhi Dadri', 'Fatehabad', 'Jhajjar', 'Jind', 'Kaithal', 'Kurukshetra', 'Mahendragarh', 'Nuh', 'Palwal', 'Rewari', 'Sirsa'
  ],
  'Assam': [
    'Guwahati (Kamrup Metropolitan)', 'Silchar (Cachar)', 'Dibrugarh', 'Jorhat', 'Nagaon', 'Tezpur (Sonitpur)', 'Tinsukia', 'Barpeta', 'Bongaigaon', 'Darrang', 'Dhubri', 'Goalpara', 'Golaghat', 'Hailakandi', 'Karimganj', 'Lakhimpur', 'Morigaon', 'Nalbari', 'Sivasagar', 'Kokrajhar'
  ],
  'Odisha': [
    'Bhubaneswar (Khurda)', 'Cuttack', 'Rourkela (Sundargarh)', 'Puri', 'Sambalpur', 'Berhampur (Ganjam)', 'Balasore', 'Baripada (Mayurbhanj)', 'Bhadrak', 'Bolangir', 'Dhenkanal', 'Jajpur', 'Jharsuguda', 'Kalahandi', 'Koraput', 'Keonjhar', 'Nayagarh', 'Rayagada'
  ],
  'Jharkhand': [
    'Ranchi', 'Jamshedpur (East Singhbhum)', 'Dhanbad', 'Bokaro', 'Hazaribagh', 'Deoghar', 'Giridih', 'Dumka', 'Chaibasa (West Singhbhum)', 'Daltonganj (Palamu)', 'Ramgarh', 'Koderma', 'Latehar', 'Lohardaga', 'Pakur', 'Sahibganj'
  ],
  'Chhattisgarh': [
    'Raipur', 'Bhilai / Durg', 'Bilaspur', 'Korba', 'Rajnandgaon', 'Jagdalpur (Bastar)', 'Ambikapur (Surguja)', 'Dhamtari', 'Janjgir-Champa', 'Kanker', 'Kawardha', 'Mahasamund', 'Raigarh'
  ],
  'Uttarakhand': [
    'Dehradun', 'Haridwar', 'Nainital (Haldwani)', 'Udham Singh Nagar (Rudrapur)', 'Roorkee', 'Pauri Garhwal', 'Tehri Garhwal', 'Almora', 'Bageshwar', 'Chamoli', 'Champawat', 'Pithoragarh', 'Rudraprayag', 'Uttarkashi'
  ],
  'Himachal Pradesh': [
    'Shimla', 'Dharamshala (Kangra)', 'Mandi', 'Solan', 'Kullu', 'Chamba', 'Hamirpur', 'Bilaspur', 'Una', 'Sirmaur (Nahan)', 'Kinnaur', 'Lahaul and Spiti'
  ],
  'Goa': [
    'North Goa (Panaji / Mapusa)', 'South Goa (Margao / Vasco da Gama)'
  ],
  'Jammu and Kashmir': [
    'Srinagar', 'Jammu', 'Anantnag', 'Baramulla', 'Budgam', 'Udhampur', 'Kathua', 'Kupwara', 'Pulwama', 'Poonch', 'Rajouri', 'Samba', 'Ganderbal', 'Bandipora', 'Kulgam', 'Shopian', 'Reasi', 'Ramban', 'Doda', 'Kishtwar'
  ],
  'Ladakh': [
    'Leh', 'Kargil'
  ],
  'Chandigarh': [
    'Chandigarh Sector Areas'
  ],
  'Puducherry': [
    'Puducherry', 'Karaikal', 'Mahe', 'Yanam'
  ],
  'Andaman and Nicobar Islands': [
    'South Andaman (Port Blair)', 'North and Middle Andaman', 'Nicobar'
  ],
  'Dadra and Nagar Haveli and Daman and Diu': [
    'Daman', 'Diu', 'Silvassa (Dadra & Nagar Haveli)'
  ],
  'Lakshadweep': [
    'Kavaratti', 'Agatti', 'Amini', 'Andrott', 'Minicoy'
  ],
  'Arunachal Pradesh': [
    'Itanagar (Papum Pare)', 'Naharlagun', 'Pasighat (East Siang)', 'Tawang', 'Ziro (Lower Subansiri)', 'Changlang', 'Dibang Valley', 'Lohit (Tezu)', 'Namsai', 'West Kameng (Bomdila)'
  ],
  'Manipur': [
    'Imphal East', 'Imphal West', 'Churachandpur', 'Thoubal', 'Bishnupur', 'Ukhrul', 'Senapati', 'Tamenglong', 'Kakching', 'Jiribam'
  ],
  'Meghalaya': [
    'Shillong (East Khasi Hills)', 'Tura (West Garo Hills)', 'Jowai (West Jaintia Hills)', 'Nongpoh (Ri-Bhoi)', 'Baghmara (South Garo Hills)', 'Williamnagar (East Garo Hills)'
  ],
  'Mizoram': [
    'Aizawl', 'Lunglei', 'Champhai', 'Kolasib', 'Serchhip', 'Mamit', 'Lawngtlai', 'Siaha'
  ],
  'Nagaland': [
    'Kohima', 'Dimapur', 'Mokokchung', 'Tuensang', 'Wokha', 'Zunheboto', 'Mon', 'Phek', 'Peren', 'Kiphire', 'Longleng', 'Chümoukedima'
  ],
  'Sikkim': [
    'Gangtok (East Sikkim)', 'Namchi (South Sikkim)', 'Gyalshing (West Sikkim)', 'Mangan (North Sikkim)', 'Pakyong', 'Soreng'
  ],
  'Tripura': [
    'Agartala (West Tripura)', 'Dharmanagar (North Tripura)', 'Udaipur (Gomati)', 'Kailashahar (Unakoti)', 'Ambassa (Dhalai)', 'Belonia (South Tripura)', 'Khowai', 'Sepahijala'
  ]
};

export const DEFAULT_INDIAN_DISTRICTS = [
  'Bengaluru Urban', 'Mysuru', 'Mumbai City', 'Pune', 'New Delhi', 'Lucknow', 'Varanasi', 'Chennai', 'Coimbatore', 'Hyderabad', 'Patna', 'Ahmedabad', 'Surat', 'Kolkata', 'Guwahati', 'Bhopal', 'Indore', 'Jaipur', 'Ranchi', 'Thiruvananthapuram', 'Ernakulam (Kochi)', 'Chandigarh', 'Dehradun', 'Bhubaneswar'
];

export function getDistrictsForState(stateName?: string): string[] {
  if (!stateName) return DEFAULT_INDIAN_DISTRICTS;
  
  // Direct match
  if (DISTRICTS_BY_STATE[stateName]) {
    return DISTRICTS_BY_STATE[stateName];
  }
  
  // Fuzzy match
  const matchedKey = Object.keys(DISTRICTS_BY_STATE).find(
    k => k.toLowerCase() === stateName.trim().toLowerCase() || stateName.toLowerCase().includes(k.toLowerCase()) || k.toLowerCase().includes(stateName.toLowerCase())
  );

  if (matchedKey && DISTRICTS_BY_STATE[matchedKey]) {
    return DISTRICTS_BY_STATE[matchedKey];
  }

  return DEFAULT_INDIAN_DISTRICTS;
}
