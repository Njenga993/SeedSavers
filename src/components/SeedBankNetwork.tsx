import React from "react";
import "../styles/SeedBankNetwork.css";

const SeedBankNetwork: React.FC = () => {
  // Group seed banks by county
  const seedBanksByCounty = [
    { id: 'BARINGO', name: 'Baringo', count: 16, seedBanks: [
      ['1', 'Endorois Community Sb', 'BARINGO'],
      ['2', 'Namunyak Seedbank', 'BARINGO'],
      ['3', 'Chomyiet Seedbank', 'BARINGO'],
      ['4', 'Toloshie Seedbank', 'BARINGO'],
      ['5', 'Naapu Seedbank', 'BARINGO'],
      ['6', 'Kupapel Seedbank', 'BARINGO'],
      ['7', 'Sossion C. Seed Bank', 'BARINGO'],
      ['8', 'Naitoty Seed Bank', 'BARINGO'],
      ['9', 'Pasinai Farmers Seed Bank', 'BARINGO'],
      ['10', 'Kaptich Farmers Seedbank', 'BARINGO'],
      ['11', 'Ngerotet Seedbank', 'BARINGO'],
      ['12', 'Ngoipiriri', 'BARINGO'],
      ['13', 'Meoro Seed Bank', 'BARINGO'],
      ['14', 'Chemeron Seed Bank', 'BARINGO'],
      ['15', 'Lamalok Seed Bank', 'BARINGO'],
      ['16', 'Seed Savers Seedbank', 'BARINGO']
    ]},
    { id: 'NAKURU', name: 'Nakuru', count: 42, seedBanks: [
      ['17', 'Ujumbe Mpya', 'NAKURU'],
      ['18', 'Muniu Seed Bank', 'NAKURU'],
      ['19', 'United Seed Bank', 'NAKURU'],
      ['20', 'Kiahiti Seed Bank', 'NAKURU'],
      ['21', 'Belacom Seed Bank', 'NAKURU'],
      ['22', 'Mwireri Seed Bank', 'NAKURU'],
      ['23', 'Eden Community Seedbak', 'NAKURU'],
      ['24', 'Makongo Farmers Seed Bank', 'NAKURU'],
      ['25', 'Mbomboi Seed Bank', 'NAKURU'],
      ['26', 'Kiambogo Seed Bank', 'NAKURU'],
      ['27', 'Kampi Moto', 'NAKURU'],
      ['28', 'Kikopey Seed Bank', 'NAKURU'],
      ['29', 'Taka Mema Seedbank', 'NAKURU'],
      ['30', 'Tumaini Seed Bank', 'NAKURU'],
      ['31', 'Thome Organic', 'NAKURU'],
      ['32', 'Team Organic', 'NAKURU'],
      ['33', 'Songoloi Farmers Seedbank', 'NAKURU'],
      ['34', 'Mzee Wanyama Community Seedbank', 'NAKURU'],
      ['35', 'Mau Narok Seed Bank', 'NAKURU'],
      ['36', 'Kasambara Bidii', 'NAKURU'],
      ['37', 'Gilgil Towns Ship Seed Bank', 'NAKURU'],
      ['38', 'Nagum Water Jar Community Seed Bank', 'NAKURU'],
      ['39', 'Wendani Thome', 'NAKURU'],
      ['40', 'Wendani Community Seed Bank', 'NAKURU'],
      ['41', 'Kasambara Bidii Community Seed Bank', 'NAKURU'],
      ['42', 'Kigogo Community Seed Bank', 'NAKURU'],
      ['43', 'Mwiruti Seed Bank', 'NAKURU'],
      ['44', 'Mbegi Seedbank', 'NAKURU'],
      ['45', 'Good Luck Seed Bank', 'NAKURU'],
      ['46', 'Kamathatha Muoroto Seed Bank', 'NAKURU'],
      ['47', 'Maraigushu Seed Bank', 'NAKURU'],
      ['48', 'Seed Savers Central Community Seed Bank', 'NAKURU'],
      ['49', 'Kiamanji Seed Bank', 'NAKURU'],
      ['50', 'Ebenezar Seed Bank', 'NAKURU'],
      ['51', 'Gema Seed Bank', 'NAKURU'],
      ['52', 'Kambaa Self Help Group', 'NAKURU'],
      ['53', 'St John New Cbo Seed Bank', 'NAKURU'],
      ['54', 'St Catherine Seed Bank', 'NAKURU'],
      ['55', 'Mbegi Jiweze Seed Bank', 'NAKURU'],
      ['56', 'Gilgil Towns Ship Seed Bank', 'NAKURU'],
      ['57', 'Wirutire Community Seedbank', 'NAKURU'],
      ['58', 'Nyakinyua Seed Bank', 'NAKURU']
    ]},
    { id: 'KAKAMEGA', name: 'Kakamega', count: 19, seedBanks: [
      ['59', 'Eshilakwe Seed Bank', 'KAKAMEGA'],
      ['60', 'Navakholo Seed Bank', 'KAKAMEGA'],
      ['61', 'Upendo Emulakha Seed Bank', 'KAKAMEGA'],
      ['62', 'Mumias West Farmers Community Seedbank', 'KAKAMEGA'],
      ['63', 'Murumba Seedbank', 'KAKAMEGA'],
      ['64', 'Munenga Seed Bank', 'KAKAMEGA'],
      ['65', 'Munduma Seed Bank', 'KAKAMEGA'],
      ['69', 'Musanda Seed Bank', 'KAKAMEGA'],
      ['70', 'Eshironyanga Seedbank', 'KAKAMEGA'],
      ['71', 'Butere Wasafi Seed Bank', 'KAKAMEGA'],
      ['73', 'Motomwaka Seed Bank', 'KAKAMEGA'],
      ['74', 'Emukaya Seed Bank', 'KAKAMEGA'],
      ['75', 'Vision Igotse Seed Bank', 'KAKAMEGA'],
      ['76', 'Mahondo Seed Bank', 'KAKAMEGA'],
      ['83', 'Mahondo Community Seedbank', 'KAKAMEGA'],
      ['84', 'Bushieni Community Seedbank', 'KAKAMEGA'],
      ['85', 'Wambulishe Community Seedbank', 'KAKAMEGA'],
      ['86', 'Mumias West Farmers Community Seedbank', 'KAKAMEGA'],
      ['111', 'Mwiyega community seedbank', 'KAKAMEGA'],
      ['112', 'Eshilakwe group seedbank', 'KAKAMEGA']
    ]},
    // Other counties would be added here following the same pattern
    { id: 'OTHER', name: 'Other Counties', count: 35, seedBanks: [
      ['66', 'Vihiga Community Seedbank', 'VIHIGA'],
      ['67', 'Vigulu Community Seed Bank', 'VIHIGA'],
      ['68', 'Essunza Community Seed Bank', 'VIHIGA'],
      ['72', 'Mwitubwi Seed Bank', 'VIHIGA'],
      ['77', 'Bukembe Community Seed Bank', 'BUNGOMA'],
      ['78', 'Mechimeru Seedbank', 'BUNGOMA'],
      ['79', 'Bulondo Seedbank', 'BUNGOMA'],
      ['80', 'Got Osimbo Seedbank', 'SIAYA'],
      ['81', 'East Yiro Seedbank', 'SIAYA'],
      ['82', 'Ambira Seedbank', 'SIAYA'],
      ['87', 'Kabudi-Agoro Community Seedbank', 'KISUMU'],
      ['88', 'Nyando Community Seedbank', 'KISUMU'],
      ['89', 'Kabudi-Agoro Community Seedbank', 'KABUDI'],
      ['90', 'Vihiga Community Seedbank', 'VIHIGA'],
      ['91', 'Vigulu Seedbank', 'VIHIGA'],
      ['92', 'Essunza Seedbank', 'VIHIGA'],
      ['93', 'Muunduma Community Seedbank', 'KAKAMEGA'],
      ['94', 'Igotse Farmers Seedbank', 'KAKAMEGA'],
      ['95', 'Odonyo Sabuk Community Seedbank', 'MACHAKOS'],
      ['96', 'Musamba Seedbank', 'KAKAMEGA'],
      ['97', 'Sunkai Community Seedbank', 'VIHIGA'],
      ['98', 'Nooya Cga Seedbank', 'KAJIADO'],
      ['99', 'Kadara Community Seedbank', 'MURANGA'],
      ['100', 'Mwiguithanio Seedbank', 'NAKURU'],
      ['101', 'Thome Organic Seedbank', 'NAKURU'],
      ['102', 'Dondori Farmers Seedbank', 'NAKURU'],
      ['103', 'Lamu Community Seedbank', 'LAMU'],
      ['104', 'Melangine Seedbank', 'NYANDARWA'],
      ['105', 'Fifty Strong Seedbank', 'NJORO'],
      ['106', 'Katilu Community Seedbank', 'TURKANA'],
      ['107', 'Kangalita Community Seedbank', 'TURKANA'],
      ['108', 'Turkwel Community Seedbank', 'TURKANA'],
      ['109', 'Kanduku Community Seed Bank', 'KANDUKU'],
      ['110', 'Mwaani Community Seed Bank', 'MWAANI']
    ]}
  ];

  return (
    <section id="csbp-network" className="sbn-network-section">
      <div className="sbn-container">
        <h2>Our Seed Bank Network</h2>
        <p className="sbn-section-intro">
          Explore our growing network of 121+ community seed banks spread across Kenya,
          each playing a vital role in preserving our agricultural heritage.
        </p>

        <div className="sbn-counties-grid">
          {seedBanksByCounty.map(county => (
            <div key={county.id} className="sbn-county-card">
              <div className="sbn-county-header">
                <h3>{county.name} County</h3>
                <span className="sbn-county-stats">{county.count} Seed Banks</span>
              </div>
              <div className="sbn-county-seedbanks">
                <div className="sbn-seedbanks-grid">
                  {county.seedBanks.map(([id, name]) => (
                    <div key={id} className="sbn-seedbank-item">
                      <span className="sbn-seedbank-id">{id}</span>
                      <span className="sbn-seedbank-name">{name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="sbn-map-section">
          <h3>Network Map</h3>
          <p>Our seed banks are strategically located across Kenya to maximize impact and accessibility</p>
          <div className="sbn-map-container">
            <iframe
              src="https://www.google.com/maps/d/u/0/embed?mid=1opDBI-BQlTTirgnvYyXccPmsuEpw85k&z=7"
              width="100%"
              height="500"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              title="Seed Savers Kenya Map"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SeedBankNetwork;