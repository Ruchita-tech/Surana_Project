import React, { useState } from "react";
import "../Style/WhoWeAre.css";
import JOHN from "../assets/Image/JOHN.png"; // Replace with actual images
import { Link } from "react-router-dom";

const generations = {
  firstGen: [
    {
     name: "Late. Shrimansa Shantilalji Jawarlalji Surana (Babuji)",
  role: "Head of the Family",
  image: JOHN,
  education: "HSC",
 profession: "Social Worker devoted to welfare, rural upliftment, and spiritual service.",
  dob: "22-02-1931",
  experience: "60+ years of leadership in trade, politics, and social service",
  location: "Bhusawal, Maharashtra, India",
  nature: "A deeply humble and spiritually grounded leader, Babuji was known for his unwavering commitment to society, compassion toward the underprivileged, and a visionary mindset that guided the family and the community alike. He carried a rare blend of simplicity, dignity, and moral strength that inspired generations.",
      description: (
        <div className="description">
          <strong>Shantilalji Jawarlalji Surana (Babuji)</strong> was a visionary leader and social reformer who founded many educational and cooperative institutions across Bhusawal and Khandesh.<br /><br />
          A lifelong Sangh Swayamsevak from age 13, he led Bhusawal BJP during the 1975 Emergency and was imprisoned for 75 days.<br /><br />
          Key contributions:
          <ul>
             <li><strong>Honored by esteemed leaders such as L.K. Advani and Amit Shah, and proudly nominated for the Padmashree Awards by the Government of Maharashtra in 2017.</strong></li>
            <li>Founder/Director of Nahata College, Bhole Vidyalaya, Swami Vivekanand School, and Hindi Seva Mandal</li>
            <li>Donated land for Go Shala, Surana Sadhana Jain Sthanak, Gautam Swadhyay Bhavan, and Atithi Bhavan</li>
            <li>Developed Bhusawal’s agro commodity trade</li>
            <li>Longtime Sanghpati of Sakal Jain Samaj</li>
           
          </ul><br />
          Guided by <em><strong>“Seva Parmo Dharma”</strong></em>, his legacy lives on through his family’s contributions in agriculture, education, healthcare, media, and politics.<br /><br />
          <strong>Birthplace:</strong> Haratale (Muktainagar), Maharashtra<br />
          <strong>Died:</strong> 14 Nov 2016, Shanti Sadan, Bhusawal<br/>
           <div className="link-align-right">
  <Link to="/babuji-tribute-page" className="next">Read Full Tribute →</Link>
</div>

        </div>
        
      ),
    },
  ],
  secondGen: [
    {
      name: "Adv. Jayantilalji Shantilalji Surana",
      role: "Son",
      image: JOHN,
      education: "LLB,BA",
      profession: "Trading business of Food Grain",
      dob: "24-06-1956",
      experience: "40+ years in cooperative leadership and grain trading",
      location: "Bhusawal, Maharashtra, India",
      nature: "Wise, devoted, and deeply responsible, known for his calm demeanor, disciplined work ethic, and unwavering commitment to both family and cooperative welfare. He carries a thoughtful approach to leadership and decision-making, earning respect across generations.",

      description: (
        <div className="description">
          Director of Jalgaon Janata Co-operative Bank,<br />
          Founding Director of Swami Vivekanand Co-operative Society & School,<br />
          Founding Director of Santoshi Mata Co-operative Society Bhusawal<br/>
          Director of APMC (Krushi Utpanna Bazar Samiti), Bhusawal,<br />
          Sanghapati of Shree Vardhaman SthanakWasi Jain Shravak Sangh, Bhusawal.<br /><br />
      
        </div>
      ),
    },
    {
      name: "Dr. Mahendraji Shantilalji Surana",
      role: "Son",
      image: JOHN,
      education: "BHMS",
      profession: "Trading business of Food Grain",
      dob: "15-07-1962",
      experience: "35+ years in trade and medical service",
      location: "Bhusawal, Maharashtra, India",
      nature: "Caring, practical, and deeply grounded, he is known for his balanced perspective, empathetic nature, and dedication to both professional responsibilities and social well-being. His calm presence and thoughtful decision-making reflect his dual background in medicine and business.",
      description: (
        <div className="description">
          A homeopath and trader, Mahendraji is respected in Bhusawal’s trade circuit.<br /><br />
          
        </div>
      ),
    },
   {
  name: "Mr. Nitinji Shantilalji Surana",
  role: "Son",
  image: JOHN,
  education: "B.Com, CA Final Appeared, LLB Final Appeared",
  profession: "Entrepreneur in agro-processing, food grain trading, and bulk agro commodity supply, with strong roots in industrial and commercial operations.",  dob: "22-05-1967",
  experience: "30+ years in agro-industrial entrepreneurship",
  location: "Bhusawal, Maharashtra, India",
  nature: "Innovative and forward-thinking, he blends strategic vision with deep compassion and humility. Known for his ethical business practices and commitment to social upliftment, he brings both heart and intellect to every endeavor, inspiring trust and respect across generations.",

description: (
    <div className="description">
      Mr. Nitinji Surana has been a trailblazer in the agro and trading sectors, consistently pioneering scalable business models.<br /><br />
      ▪ Founding Secretary of Jalgaon Vyapari Association – actively working to protect and promote the interests of local traders.<br />
      ▪ Founder and Leader of multiple agro-processing and distribution ventures in Maharashtra.<br />
      ▪ Involved in the strategic bulk movement of grains and agro products across regions.<br />
      ▪ Actively contributes to social and media outreach through Surana Group’s communication and public initiatives.<br /><br />
      His strong foundation in commerce and law, combined with his practical business acumen, has positioned him as one of the key figures in the group’s ongoing growth and ethical success.
    </div>
  ),
}

  ],
  thirdGen: [
    {
      name: "Mr. Hitesh Jayantilalji Surana",
      role: "Grandson",
      image: JOHN,
      education: "M.com,Diploma in Taxation",
      profession: "Trading business of Food Grain",
      dob: "18-01-1984",
      experience: "15+ years in trading",
      location: "Bhusawal",
      nature: "Energetic and meticulous, he brings a detail-oriented approach to every task. Known for his dedication to community welfare and consistent professionalism, he combines sharp business acumen with a strong sense of social responsibility.",
      description: "Actively involved in Retail And Wholesale grain trade and community development."
    },
    {
      name: "Mr. Vishal Jayantilalji Surana",
      role: "Grandson",
      image: JOHN,
      education: "M.com,Diploma in Taxation",
      profession: "Trading business of Food Grain",
      dob: "18-06-1985",
      experience: "15+ years in business and social involvement",
      location: "Bhusawal",
      nature: "Socially active and loyal, he is deeply committed to community engagement and family values. With a visionary mindset, he blends modern thinking with traditional wisdom, striving for inclusive growth in both business and society.",
      description: "Former Bhartiya Janata Yuva Morcha Secretary. Combines youth leadership with business."
    },
    
      {
  name: "CA. Siddharth Mahendraji Surana",
  role: "Grandson",
  image: JOHN,
  education: "M.com",
  profession: "Chartered Accountant",
  dob: "13-12-1988",
  experience: "10+ years of professional experience in finance, taxation, and audit",
  location: "Bhusawal",
  nature: "Sincere and strategic, he is a quiet yet impactful leader known for his analytical thinking and calm presence. His disciplined mindset, professional integrity, and thoughtful approach make him a reliable pillar in both business and family matters.",
  description: "Modern trader with strong values and business skills."
},
    {
  
  name: "Er. Samkit Nitinji Surana",
  role: "Grandson",
  image: JOHN,
  education: "B.E., UPSC Appeared, PMBA, LLB Appeared",
profession: "Entrepreneur and social worker engaged in food grain trading, warehousing, real estate, legal consultancy, exports, and community development initiatives.",
  dob: "06-06-1993",
  experience: "Over 10 years of diversified entrepreneurial experience across agribusiness, healthcare tech, media, infrastructure, and social development.",
  location: "Bhusawal",
  nature: "A visionary and socially aware leader, driven by innovation, community service, and digital transformation. Known for his strategic thinking, grounded nature, and purpose-led mindset, he balances business excellence with a strong sense of social responsibility. His calm confidence and action-driven approach inspire those around him.",
  description: "Er. Samkit Nitinji Surana represents the new generation of Surana leadership—bold, enterprising, and values-driven. With a strong academic foundation and a wide spectrum of experience in agro-trading, carting, warehousing, legal consultancy, infrastructure, and exports, he is deeply involved in shaping the modern direction of the family enterprise. Beyond business, his passion for social work is evident through his regular involvement in educational, healthcare, and community upliftment programs. He bridges traditional values with modern tools to serve both economic growth and human development. His contributions reflect a unique blend of entrepreneurship and humanitarian service."

}

  ]
};

const WhoWeAre = () => {
  const [selectedMember, setSelectedMember] = useState(null);

  return (
    <div className="who-we-are-container">
      <h1>Meet Our Family</h1>
      <p className="family-tagline">
        A strong family foundation built on values, service, and entrepreneurship.
      </p>

      {Object.entries(generations).map(([genKey, members], i) => (
        <div key={genKey} className={`generation generation-${i + 1}`}>
          <h2>{genKey === "firstGen" ? "Founding Generation" :
                genKey === "secondGen" ? "Sons" : "Grandsons"}</h2>
          <div className="family-grid">
            {members.map((member, index) => (

              <div className="family-card" key={index} onClick={() => setSelectedMember(member)}>
                <div className="image-container">
                 <img src={member.image} alt={member.name} />
               </div>
             <div className="card-content">
             <p className="role">{member.role}</p>
             <h3>{member.name}</h3>
             
             <p><strong>Profession:</strong> {member.profession}</p>
          </div>
      </div>  
            ))}
          </div>
        </div>
      ))}

      {selectedMember && (
        <div className="modal-overlay" onClick={() => setSelectedMember(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-button" onClick={() => setSelectedMember(null)}>×</button>
            <div className="modal-body">
              <div className="modal-left">
                <h2>{selectedMember.name}</h2>
                <p><strong>Role:</strong> {selectedMember.role}</p>
                <p><strong>Date of Birth:</strong> {selectedMember.dob}</p>
                <p><strong>Location:</strong> {selectedMember.location}</p>
                <p><strong>Education:</strong> {selectedMember.education}</p>
                <p><strong>Profession:</strong> {selectedMember.profession}</p>
                <p><strong>Experience:</strong> {selectedMember.experience}</p>
                <p><strong>Nature:</strong> {selectedMember.nature}</p>
                <p><strong>Description:</strong> {selectedMember.description}</p>
              </div>
              <div className="modal-right">
                <img src={selectedMember.image} alt={selectedMember.name} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WhoWeAre;
