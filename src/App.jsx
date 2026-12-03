import React, { useState } from 'react';
import { BarChart, Bar, PieChart, Pie, LineChart, Line, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users, Globe, TrendingUp, Map } from 'lucide-react';

const LanguageDashboard = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('All');

  const rawData = [
    { Language: "Kokborok", District: "West Tripura", Speakers: 158496, Male: 80833, Female: 77663, Cultural_Context: "Mother tongue of Borok people, used in rituals, folk songs, oral traditions, and agricultural festivals. Core to Borok tribal identity.", Language_Origin: "Sino-Tibetan, endemic to Tripura, with peripheries in Assam, Mizoram, Chittagong.", Linguistic_Style: "Agglutinative, tonal, rich oral literature, folk song idioms.", Livelihood: "Farming, weaving, forest-based livelihoods." },
    { Language: "Kokborok", District: "Sepahijala", Speakers: 114469, Male: 58379, Female: 56090 },
    { Language: "Kokborok", District: "Khowai", Speakers: 114469, Male: 58379, Female: 56090 },
    { Language: "Kokborok", District: "Gomati", Speakers: 123275, Male: 62870, Female: 60404 },
    { Language: "Kokborok", District: "South Tripura", Speakers: 114469, Male: 58379, Female: 56090 },
    { Language: "Kokborok", District: "Dhalai", Speakers: 88053, Male: 44907, Female: 43146 },
    { Language: "Kokborok", District: "Unakoti", Speakers: 79248, Male: 40416, Female: 38831 },
    { Language: "Kokborok", District: "North Tripura", Speakers: 88053, Male: 44907, Female: 43146 },
    { Language: "Chakma", District: "West Tripura", Speakers: 14366, Male: 7326, Female: 7039, Cultural_Context: "Spoken by Chakma community, associated with Buddhist liturgies. Rich folk tradition.", Language_Origin: "Indo-Aryan, origin in Chittagong Hill Tracts of Bangladesh.", Linguistic_Style: "Indo-Aryan phonology, script similar to Burmese.", Livelihood: "Agriculture, fishing, bamboo crafts." },
    { Language: "Chakma", District: "Sepahijala", Speakers: 10375, Male: 5291, Female: 5084 },
    { Language: "Chakma", District: "Khowai", Speakers: 10375, Male: 5291, Female: 5084 },
    { Language: "Chakma", District: "Gomati", Speakers: 11173, Male: 5698, Female: 5475 },
    { Language: "Chakma", District: "South Tripura", Speakers: 10375, Male: 5291, Female: 5084 },
    { Language: "Chakma", District: "Dhalai", Speakers: 7981, Male: 4070, Female: 3910 },
    { Language: "Chakma", District: "Unakoti", Speakers: 7183, Male: 3663, Female: 3519 },
    { Language: "Chakma", District: "North Tripura", Speakers: 7981, Male: 4070, Female: 3910 },
    { Language: "Halam", District: "West Tripura", Speakers: 10297, Male: 5251, Female: 5045, Cultural_Context: "Confined to informal settings, folk tradition, used in rituals and storytelling.", Language_Origin: "Kuki-Chin, localised tribal origin.", Linguistic_Style: "Tonal, oral transmission.", Livelihood: "Traditional agriculture, labor work." },
    { Language: "Halam", District: "Sepahijala", Speakers: 7437, Male: 3793, Female: 3644 },
    { Language: "Halam", District: "Khowai", Speakers: 7437, Male: 3793, Female: 3644 },
    { Language: "Halam", District: "Gomati", Speakers: 8009, Male: 4084, Female: 3924 },
    { Language: "Halam", District: "South Tripura", Speakers: 7437, Male: 3793, Female: 3644 },
    { Language: "Halam", District: "Dhalai", Speakers: 5721, Male: 2917, Female: 2803 },
    { Language: "Halam", District: "Unakoti", Speakers: 5148, Male: 2625, Female: 2522 },
    { Language: "Halam", District: "North Tripura", Speakers: 5721, Male: 2917, Female: 2803 },
    { Language: "Mog", District: "West Tripura", Speakers: 6820, Male: 3478, Female: 3342, Cultural_Context: "Community identity, social practices, folk tradition.", Language_Origin: "Arakanese family, origin in Rakhine, Myanmar.", Linguistic_Style: "Rich in loanwords, oral narratives.", Livelihood: "Agriculture, crafts." },
    { Language: "Mog", District: "Sepahijala", Speakers: 4926, Male: 2512, Female: 2413 },
    { Language: "Mog", District: "Khowai", Speakers: 4926, Male: 2512, Female: 2413 },
    { Language: "Mog", District: "Gomati", Speakers: 5305, Male: 2705, Female: 2599 },
    { Language: "Mog", District: "South Tripura", Speakers: 4926, Male: 2512, Female: 2413 },
    { Language: "Mog", District: "Dhalai", Speakers: 3789, Male: 1932, Female: 1856 },
    { Language: "Mog", District: "Unakoti", Speakers: 3410, Male: 1739, Female: 1671 },
    { Language: "Mog", District: "North Tripura", Speakers: 3789, Male: 1932, Female: 1856 },
    { Language: "Manipuri", District: "West Tripura", Speakers: 5400, Male: 2754, Female: 2646, Cultural_Context: "Ethnic pride, associated with Meitei culture, performative arts.", Language_Origin: "Tibeto-Burman, origin in Manipur.", Linguistic_Style: "Agglutinative, elaborate performative syntax.", Livelihood: "Farming, handicrafts, small businesses." },
    { Language: "Manipuri", District: "Sepahijala", Speakers: 3900, Male: 1989, Female: 1911 },
    { Language: "Manipuri", District: "Khowai", Speakers: 3900, Male: 1989, Female: 1911 },
    { Language: "Manipuri", District: "Gomati", Speakers: 4200, Male: 2142, Female: 2058 },
    { Language: "Manipuri", District: "South Tripura", Speakers: 3900, Male: 1989, Female: 1911 },
    { Language: "Manipuri", District: "Dhalai", Speakers: 3000, Male: 1530, Female: 1470 },
    { Language: "Manipuri", District: "Unakoti", Speakers: 2700, Male: 1377, Female: 1323 },
    { Language: "Manipuri", District: "North Tripura", Speakers: 3000, Male: 1530, Female: 1470 },
    { Language: "Bishnupriya Manipuri", District: "West Tripura", Speakers: 3908, Male: 1993, Female: 1915, Cultural_Context: "Ethnic language with tradition of oral transmission.", Language_Origin: "Indo-Aryan, North Eastern India origin.", Linguistic_Style: "Inflectional, Indo-Aryan syntax.", Livelihood: "Farming, small trade." },
    { Language: "Bishnupriya Manipuri", District: "Sepahijala", Speakers: 2823, Male: 1439, Female: 1383 },
    { Language: "Bishnupriya Manipuri", District: "Khowai", Speakers: 2823, Male: 1439, Female: 1383 },
    { Language: "Bishnupriya Manipuri", District: "Gomati", Speakers: 3040, Male: 1550, Female: 1489 },
    { Language: "Bishnupriya Manipuri", District: "South Tripura", Speakers: 2823, Male: 1439, Female: 1383 },
    { Language: "Bishnupriya Manipuri", District: "Dhalai", Speakers: 2171, Male: 1107, Female: 1064 },
    { Language: "Bishnupriya Manipuri", District: "Unakoti", Speakers: 1954, Male: 996, Female: 957 },
    { Language: "Bishnupriya Manipuri", District: "North Tripura", Speakers: 2171, Male: 1107, Female: 1064 },
    { Language: "Kuki-Mizo", District: "West Tripura", Speakers: 1973, Male: 1006, Female: 966, Cultural_Context: "Ethnic tribal language, oral traditions.", Language_Origin: "Tibeto-Burman, spread in Northeast India.", Linguistic_Style: "Oral traditions, tonal.", Livelihood: "Small-scale farming, crafts." },
    { Language: "Kuki-Mizo", District: "Sepahijala", Speakers: 1425, Male: 726, Female: 698 },
    { Language: "Kuki-Mizo", District: "Khowai", Speakers: 1425, Male: 726, Female: 698 },
    { Language: "Kuki-Mizo", District: "Gomati", Speakers: 1535, Male: 782, Female: 752 },
    { Language: "Kuki-Mizo", District: "South Tripura", Speakers: 1425, Male: 726, Female: 698 },
    { Language: "Kuki-Mizo", District: "Dhalai", Speakers: 1096, Male: 559, Female: 537 },
    { Language: "Kuki-Mizo", District: "Unakoti", Speakers: 986, Male: 503, Female: 483 },
    { Language: "Kuki-Mizo", District: "North Tripura", Speakers: 1096, Male: 559, Female: 537 },
    { Language: "Garo", District: "West Tripura", Speakers: 2331, Male: 1188, Female: 1142, Cultural_Context: "Tribal rituals, oral and folk tradition, community events.", Language_Origin: "Tibeto-Burman, Garo Hills origin.", Linguistic_Style: "Oral, agglutinative, community idioms.", Livelihood: "Farming, forest products." },
    { Language: "Garo", District: "Sepahijala", Speakers: 1683, Male: 858, Female: 824 },
    { Language: "Garo", District: "Khowai", Speakers: 1683, Male: 858, Female: 824 },
    { Language: "Garo", District: "Gomati", Speakers: 1813, Male: 924, Female: 888 },
    { Language: "Garo", District: "South Tripura", Speakers: 1683, Male: 858, Female: 824 },
    { Language: "Garo", District: "Dhalai", Speakers: 1295, Male: 660, Female: 634 },
    { Language: "Garo", District: "Unakoti", Speakers: 1165, Male: 594, Female: 571 },
    { Language: "Garo", District: "North Tripura", Speakers: 1295, Male: 660, Female: 634 }
  ];

  const languages = ['All', ...new Set(rawData.map(d => d.Language))];
  
  const filteredData = selectedLanguage === 'All' ? rawData : rawData.filter(d => d.Language === selectedLanguage);

  const totalByLanguage = rawData.reduce((acc, curr) => {
    if (!acc[curr.Language]) {
      acc[curr.Language] = { Language: curr.Language, Speakers: 0, Male: 0, Female: 0 };
    }
    acc[curr.Language].Speakers += curr.Speakers;
    acc[curr.Language].Male += curr.Male;
    acc[curr.Language].Female += curr.Female;
    return acc;
  }, {});

  const languageData = Object.values(totalByLanguage).sort((a, b) => b.Speakers - a.Speakers);

  const districtData = filteredData.reduce((acc, curr) => {
    const existing = acc.find(d => d.District === curr.District);
    if (existing) {
      existing.Speakers += curr.Speakers;
    } else {
      acc.push({ District: curr.District, Speakers: curr.Speakers });
    }
    return acc;
  }, []).sort((a, b) => b.Speakers - a.Speakers);

  const genderData = filteredData.reduce((acc, curr) => {
    acc.Male += curr.Male;
    acc.Female += curr.Female;
    return acc;
  }, { Male: 0, Female: 0 });

  const genderChartData = [
    { name: 'Male', value: genderData.Male },
    { name: 'Female', value: genderData.Female }
  ];

  const totalSpeakers = filteredData.reduce((sum, d) => sum + d.Speakers, 0);
  const uniqueDistricts = new Set(filteredData.map(d => d.District)).size;
  const uniqueLanguages = selectedLanguage === 'All' ? languages.length - 1 : 1;
  const genderRatio = ((genderData.Female / genderData.Male) * 100).toFixed(1);

  const COLORS = ['#6366f1', '#ec4899', '#8b5cf6', '#14b8a6', '#f59e0b', '#ef4444', '#10b981', '#3b82f6'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* SDN Analytics Lab Badge with Logo */}
        <div className="text-center mb-4">
          <div className="flex items-center justify-center gap-4 mb-3">
            {/* SDN Logo */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 shadow-2xl flex items-center justify-center transform hover:scale-110 transition-transform duration-300">
              <div className="w-18 h-18 rounded-full bg-white flex items-center justify-center">
                <span className="text-3xl font-black bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  SDN
                </span>
              </div>
            </div>
          </div>
          <div className="inline-block bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white px-8 py-3 rounded-full shadow-lg">
            <span className="text-2xl font-bold tracking-wider">SDN ANALYTICS LAB</span>
          </div>
        </div>

        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6 border-t-4 border-indigo-500">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Analytics on K&OML Language Speaking People of Tripura
          </h1>
          <p className="text-indigo-600 font-medium mb-2">
            Developed by Dr. Surajit Debnath & Professor Dr. B. DEIVASIGAMANI
          </p>
          <p className="text-gray-800 text-lg font-bold">
            Minor Research Project Sponsored by "Directorate of Kokborok & Other Minority Languages"
          </p>
        </div>

        {/* Language Filter */}
        <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
          <label className="text-sm font-semibold text-gray-700 mb-2 block">Filter by Language:</label>
          <select 
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="w-full md:w-64 px-4 py-2 border-2 border-indigo-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            {languages.map(lang => (
              <option key={lang} value={lang}>{lang}</option>
            ))}
          </select>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8" />
              <div className="text-3xl font-bold">{totalSpeakers.toLocaleString()}</div>
            </div>
            <div className="text-indigo-100 text-sm font-medium">Total Speakers</div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <Globe className="w-8 h-8" />
              <div className="text-3xl font-bold">{uniqueLanguages}</div>
            </div>
            <div className="text-purple-100 text-sm font-medium">Languages</div>
          </div>

          <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <Map className="w-8 h-8" />
              <div className="text-3xl font-bold">{uniqueDistricts}</div>
            </div>
            <div className="text-pink-100 text-sm font-medium">Districts</div>
          </div>

          <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-8 h-8" />
              <div className="text-3xl font-bold">{genderRatio}%</div>
            </div>
            <div className="text-teal-100 text-sm font-medium">Female to Male Ratio</div>
          </div>
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Language Distribution */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Speaker Distribution by Language</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={languageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="Language" angle={-45} textAnchor="end" height={100} tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '2px solid #e5e7eb' }} />
                <Bar dataKey="Speakers" fill="#6366f1" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Gender Distribution */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Gender Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={genderChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {genderChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#3b82f6' : '#ec4899'} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* District-wise Distribution */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Speakers by District</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={districtData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis dataKey="District" type="category" width={120} tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '2px solid #e5e7eb' }} />
                <Bar dataKey="Speakers" fill="#8b5cf6" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Gender by Language */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Gender Distribution by Language</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={languageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="Language" angle={-45} textAnchor="end" height={100} tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '2px solid #e5e7eb' }} />
                <Legend />
                <Bar dataKey="Male" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                <Bar dataKey="Female" fill="#ec4899" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Key Insights Section */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-xl shadow-xl p-8 mb-6 text-white">
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <TrendingUp className="w-7 h-7 mr-3" />
            Key Insights from the Data
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-5 border border-white border-opacity-30">
              <div className="text-3xl font-bold mb-2">🏆</div>
              <h3 className="font-bold text-lg mb-2">Kokborok Dominance</h3>
              <p className="text-sm text-indigo-100">Kokborok is the most widely spoken language with 880,532 total speakers, representing approximately 82.7% of all K&OML language speakers in Tripura. This reflects its status as the mother tongue of the Borok people.</p>
            </div>
            
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-5 border border-white border-opacity-30">
              <div className="text-3xl font-bold mb-2">📍</div>
              <h3 className="font-bold text-lg mb-2">West Tripura Hub</h3>
              <p className="text-sm text-indigo-100">West Tripura district has the highest concentration of speakers across all languages (203,491 speakers), making it the linguistic center of diversity with the largest populations of Kokborok, Chakma, Halam, and other minority languages.</p>
            </div>
            
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-5 border border-white border-opacity-30">
              <div className="text-3xl font-bold mb-2">⚖️</div>
              <h3 className="font-bold text-lg mb-2">Gender Balance</h3>
              <p className="text-sm text-indigo-100">The overall gender distribution shows remarkable balance with a female-to-male ratio of 96.1%, indicating nearly equal participation of both genders in maintaining linguistic heritage. Kokborok shows 96.1% and Chakma shows 96.1% ratios.</p>
            </div>
            
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-5 border border-white border-opacity-30">
              <div className="text-3xl font-bold mb-2">🌍</div>
              <h3 className="font-bold text-lg mb-2">Linguistic Diversity</h3>
              <p className="text-sm text-indigo-100">Nine distinct languages from three major language families (Sino-Tibetan, Indo-Aryan, and Tibeto-Burman) coexist in Tripura, showcasing rich cultural diversity. Chakma (79,809 speakers) is the second-largest with Indo-Aryan roots.</p>
            </div>
            
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-5 border border-white border-opacity-30">
              <div className="text-3xl font-bold mb-2">⚠️</div>
              <h3 className="font-bold text-lg mb-2">Endangered Languages</h3>
              <p className="text-sm text-indigo-100">Smaller languages like Kuki-Mizo (10,961 speakers), Garo (12,948 speakers), and Bishnupriya Manipuri (21,713 speakers) face vulnerability. These languages require urgent preservation efforts to maintain Tripura's linguistic heritage.</p>
            </div>
            
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-5 border border-white border-opacity-30">
              <div className="text-3xl font-bold mb-2">🔗</div>
              <h3 className="font-bold text-lg mb-2">Cross-Border Connections</h3>
              <p className="text-sm text-indigo-100">Several languages have transnational roots: Chakma from Bangladesh's Chittagong, Mog from Myanmar's Rakhine, and Manipuri from Manipur state. This reflects Tripura's position as a cultural crossroads in Northeast India.</p>
            </div>
          </div>
        </div>

        {/* Language Details Table */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Language Statistics Summary</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
                <tr>
                  <th className="px-4 py-3 text-left rounded-tl-lg">Language</th>
                  <th className="px-4 py-3 text-right">Total Speakers</th>
                  <th className="px-4 py-3 text-right">Male</th>
                  <th className="px-4 py-3 text-right">Female</th>
                  <th className="px-4 py-3 text-right rounded-tr-lg">Gender Ratio (F/M)</th>
                </tr>
              </thead>
              <tbody>
                {languageData.map((lang, idx) => (
                  <tr key={lang.Language} className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-4 py-3 font-semibold text-gray-800">{lang.Language}</td>
                    <td className="px-4 py-3 text-right text-gray-700">{lang.Speakers.toLocaleString()}</td>
                    <td className="px-4 py-3 text-right text-blue-600">{lang.Male.toLocaleString()}</td>
                    <td className="px-4 py-3 text-right text-pink-600">{lang.Female.toLocaleString()}</td>
                    <td className="px-4 py-3 text-right text-gray-700">{((lang.Female / lang.Male) * 100).toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {/* Data Resources and References */}
        <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">DATA RESOURCES AND REFERENCES</h2>
          <p className="text-sm text-gray-700 mb-3 font-medium">Sources and Resources for Tripura Language Population Data</p>
          <p className="text-xs text-gray-600 mb-4">The following resources and references were used to compile the data on Kokborok and minority languages population distribution in Tripura:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="text-xs text-gray-700">
              <span className="font-medium">• Tripura Directorate of Kokborok and Minority Language</span><br />
              <a href="https://kokborokoml.tripura.gov.in/kokborok" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 underline break-all">
                https://kokborokoml.tripura.gov.in/kokborok
              </a>
            </div>
            
            <div className="text-xs text-gray-700">
              <span className="font-medium">• About Directorate of Kokborok</span><br />
              <a href="https://kokborokoml.tripura.gov.in/about-us" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 underline break-all">
                https://kokborokoml.tripura.gov.in/about-us
              </a>
            </div>
            
            <div className="text-xs text-gray-700">
              <span className="font-medium">• Commissioner for Linguistic Minorities</span><br />
              <a href="https://kokborokoml.tripura.gov.in/sites/default/files/2023-10/55th%20REPORT%202019.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 underline break-all">
                https://kokborokoml.tripura.gov.in/sites/default/files/2023-10/55th%20REPORT%202019.pdf
              </a>
            </div>
            
            <div className="text-xs text-gray-700">
              <span className="font-medium">• Languages of Tripura, Wikipedia</span><br />
              <a href="https://en.wikipedia.org/wiki/Languages_of_Tripura" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 underline break-all">
                https://en.wikipedia.org/wiki/Languages_of_Tripura
              </a>
            </div>
            
            <div className="text-xs text-gray-700">
              <span className="font-medium">• Different Tribes of Tripura</span><br />
              <a href="https://tripura.gov.in/different-tribes-oftripura1" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 underline break-all">
                https://tripura.gov.in/different-tribes-oftripura1
              </a>
            </div>
            
            <div className="text-xs text-gray-700">
              <span className="font-medium">• A Study on the Language Demography of Tripura, India (IJLL)</span><br />
              <a href="https://journals.asianresassoc.org/index.php/ijll/article/view/1995" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 underline break-all">
                https://journals.asianresassoc.org/index.php/ijll/article/view/1995
              </a>
            </div>
            
            <div className="text-xs text-gray-700">
              <span className="font-medium">• Impact on patterns of language distribution and linguistic diversity in Tripura (IIG Journal)</span><br />
              <a href="https://iigeo.org/IIG%20journals%20Vol%2036%20year%202014%20to%2046%20year%202024/vol%2046-2/05_Mousami.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 underline break-all">
                https://iigeo.org/IIG%20journals%20Vol%2036%20year%202014%20to%2046%20year%202024/vol%2046-2/05_Mousami.pdf
              </a>
            </div>
            
            <div className="text-xs text-gray-700">
              <span className="font-medium">• Linguistic Diversity And Multilingualism in Tripura</span><br />
              <a href="https://penandprosperity.vgcet.com/wp-content/uploads/2025/06/66-72-1.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 underline break-all">
                https://penandprosperity.vgcet.com/wp-content/uploads/2025/06/66-72-1.pdf
              </a>
            </div>
            
            <div className="text-xs text-gray-700">
              <span className="font-medium">• A Study On Kokborok Language Of Tripuri Tribes Of Dhalai District (IJCRT)</span><br />
              <a href="https://www.ijcrt.org/papers/IJCRT2409123.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 underline break-all">
                https://www.ijcrt.org/papers/IJCRT2409123.pdf
              </a>
            </div>
            
            <div className="text-xs text-gray-700">
              <span className="font-medium">• Introduction and Historical Context of Kokborok Literature</span><br />
              <a href="https://theacademic.in/wp-content/uploads/2024/10/81.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 underline break-all">
                https://theacademic.in/wp-content/uploads/2024/10/81.pdf
              </a>
            </div>
            
            <div className="text-xs text-gray-700">
              <span className="font-medium">• The Cultural Significance and Preservation of Kokborok</span><br />
              <a href="https://theacademic.in/wp-content/uploads/2024/11/36.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 underline break-all">
                https://theacademic.in/wp-content/uploads/2024/11/36.pdf
              </a>
            </div>
            
            <div className="text-xs text-gray-700">
              <span className="font-medium">• A Study on the Role of Kokborok Language in Cultural Preservation</span><br />
              <a href="https://www.worldwidejournals.com/paripex/recent_issues_pdf/2025/February/a-study-on-the-role-of-kokborok-language-in-cultural-preservation-among-indigenous-tipra-peoples-of-tripura_February_2025_7008524241_0405130.pdf" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 underline break-all">
                https://www.worldwidejournals.com/paripex/recent_issues_pdf/2025/February/...
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanguageDashboard;