import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Sprout, CloudSun, LineChart, Bug, MessageCircleHeart, Landmark, ArrowRight, Wheat, CheckCircle2, TrendingUp } from "lucide-react";
import PublicNavbar from "../components/PublicNavbar.jsx";
import SoilCrossSection from "../components/SoilCrossSection.jsx";

/* ─── Wheat field SVG banner ─── */
const WheatFieldBanner = () => (
  <svg viewBox="0 0 900 200" xmlns="http://www.w3.org/2000/svg" style={{width:"100%",height:"100%",display:"block"}}>
    <defs>
      <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#93c5fd"/>
        <stop offset="70%" stopColor="#fef3c7"/>
        <stop offset="100%" stopColor="#fde68a"/>
      </linearGradient>
    </defs>
    <rect width="900" height="200" fill="url(#sky1)"/>
    <circle cx="800" cy="45" r="36" fill="#fef08a" opacity="0.9"/>
    <circle cx="800" cy="45" r="22" fill="#fde047"/>
    <ellipse cx="100" cy="50" rx="65" ry="22" fill="white" opacity="0.8"/>
    <ellipse cx="145" cy="37" rx="48" ry="19" fill="white" opacity="0.8"/>
    <ellipse cx="350" cy="60" rx="58" ry="21" fill="white" opacity="0.65"/>
    <ellipse cx="580" cy="42" rx="52" ry="20" fill="white" opacity="0.6"/>
    <rect y="135" width="900" height="65" fill="#15803d"/>
    <rect y="135" width="900" height="8" fill="#92400e" opacity="0.2"/>
    <rect y="150" width="900" height="6" fill="#92400e" opacity="0.12"/>
    <rect y="162" width="900" height="5" fill="#92400e" opacity="0.08"/>
  </svg>
);

/* ─── Kisan testimonial card ─── */
const KisanCard = ({emoji,name,village,state,crop,quote}) => (
  <div style={{background:"rgba(255,255,255,0.93)",border:"1px solid rgba(200,134,30,0.2)",borderRadius:"1.25rem",padding:"1.5rem",display:"flex",flexDirection:"column",gap:"1rem",height:"100%",boxShadow:"0 2px 16px rgba(28,20,9,0.07)"}}>
    <div style={{display:"flex",alignItems:"flex-start",gap:"0.75rem"}}>
      <div style={{fontSize:"2.5rem",lineHeight:1,flexShrink:0}}>{emoji}</div>
      <div>
        <p style={{fontWeight:700,fontSize:"0.875rem",color:"#1c1409",margin:0}}>{name}</p>
        <p style={{fontSize:"0.75rem",color:"rgba(107,82,48,0.65)",margin:"0.2rem 0 0"}}>{village}, {state}</p>
        <span style={{display:"inline-flex",alignItems:"center",gap:"0.25rem",background:"rgba(39,188,50,0.1)",color:"#187a1f",border:"1px solid rgba(39,188,50,0.2)",borderRadius:"9999px",padding:"0.2rem 0.6rem",fontSize:"0.7rem",fontWeight:700,marginTop:"0.4rem"}}>
          🌾 {crop}
        </span>
      </div>
    </div>
    <p style={{fontSize:"0.875rem",lineHeight:1.65,color:"rgba(90,61,30,0.88)",fontStyle:"italic",flex:1,margin:0}}>"{quote}"</p>
    <div>{'★★★★★'.split('').map((s,i)=><span key={i} style={{color:"#d97706",fontSize:"0.8rem"}}>{s}</span>)}</div>
  </div>
);

const FEATURES = [
  {icon:Sprout,           key:1, tag:"🌱 Mitti",         bg:"linear-gradient(135deg,#27bc32,#064e3b)", glow:"rgba(39,188,50,0.3)",  bd:"rgba(39,188,50,0.28)"},
  {icon:LineChart,        key:2, tag:"📈 Kamai",          bg:"linear-gradient(135deg,#d9a03d,#875212)", glow:"rgba(200,134,30,0.3)", bd:"rgba(200,134,30,0.28)"},
  {icon:Bug,              key:3, tag:"🐛 Rog Pahchaan",   bg:"linear-gradient(135deg,#f43f5e,#881337)", glow:"rgba(244,63,94,0.3)",  bd:"rgba(244,63,94,0.28)"},
  {icon:CloudSun,         key:4, tag:"🌤 Mausam",         bg:"linear-gradient(135deg,#38bdf8,#075985)", glow:"rgba(56,189,248,0.3)", bd:"rgba(56,189,248,0.28)"},
  {icon:MessageCircleHeart,key:5,tag:"🤖 AI Sahayak",     bg:"linear-gradient(135deg,#a855f7,#581c87)", glow:"rgba(168,85,247,0.3)", bd:"rgba(168,85,247,0.28)"},
  {icon:Landmark,         key:6, tag:"🏛 Sarkar Yojana",  bg:"linear-gradient(135deg,#fbbf24,#78350f)", glow:"rgba(251,191,36,0.3)", bd:"rgba(251,191,36,0.28)"},
];

const KISANS = [
  {emoji:"🧑\u200d🌾",name:"Suresh Yadav",   village:"Kanpur Dehat",state:"UP",         crop:"Gehun + Dhan",   quote:"Pehle lab report samajh nahi aati thi. Ab KhetSetu seedha batata hai kaun si khaad daalni hai. Pichle season mein 30% zyada paidawar hui."},
  {emoji:"👩\u200d🌾",name:"Kamala Devi",    village:"Nashik",      state:"Maharashtra",crop:"Pyaaz + Tamatar", quote:"Mausam ki sahi jaankari se plan karti hoon kab sinchai karni hai. Paani ki bachat hoti hai aur fasal bhi behtar hoti hai."},
  {emoji:"👨\u200d🌾",name:"Harbhajan Singh",village:"Ludhiana",    state:"Punjab",     crop:"Makka + Sarson",  quote:"Mandi bhav wala feature bahut kaam ka hai. Sahi waqt pe becha toh is saal ₹45,000 extra mil gaye. Sach mein kaam ki cheez hai."},
];

const STATS = [
  {num:"12,000+",label:"Kisan join kar chuke",icon:"🧑\u200d🌾",color:"#27bc32"},
  {num:"50+",    label:"Fasal database mein", icon:"🌽",           color:"#d9a03d"},
  {num:"9",      label:"Bhaasha mein uplabdh",icon:"🗣",           color:"#0284c7"},
  {num:"100%",   label:"Bilkul muft",          icon:"🆓",           color:"#a855f7"},
];

const Landing = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen" style={{background:"linear-gradient(165deg,#f5f9f2 0%,#fdf8ee 30%,#f5f9f2 65%,#fef9ee 100%)"}}>

      {/* background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{zIndex:0}}>
        <div className="absolute" style={{top:0,left:0,width:700,height:700,borderRadius:"50%",filter:"blur(80px)",opacity:0.35,background:"radial-gradient(circle,rgba(39,188,50,0.22) 0%,transparent 70%)"}}/>
        <div className="absolute" style={{top:80,right:0,width:600,height:600,borderRadius:"50%",filter:"blur(80px)",opacity:0.3,background:"radial-gradient(circle,rgba(200,134,30,0.18) 0%,transparent 70%)"}}/>
        <div className="absolute inset-0" style={{backgroundImage:"radial-gradient(circle,#875212 1px,transparent 1px)",backgroundSize:"36px 36px",opacity:0.025}}/>
      </div>

      <PublicNavbar />

      {/* ═══════ HERO ═══════ */}
      <section className="relative pt-12 pb-0" style={{zIndex:10}}>
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center pb-16 lg:pb-24">

            {/* Left copy */}
            <div className="animate-slide-up-fade">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6"
                style={{background:"rgba(255,255,255,0.88)",border:"1px solid rgba(200,134,30,0.3)",backdropFilter:"blur(12px)",boxShadow:"0 2px 16px rgba(200,134,30,0.14)",fontSize:"0.8rem",fontWeight:700,color:"#875212"}}>
                <Wheat size={15} style={{color:"#d9a03d"}}/>
                {t("landing.badge")}
              </div>

              {/* Headline */}
              <h1 className="font-display font-extrabold tracking-tight" style={{fontSize:"clamp(2.4rem,5.5vw,4rem)",color:"#1c1409",lineHeight:1.07}}>
                {t("landing.titleLine1")}
                <br/>
                <span style={{background:"linear-gradient(135deg,#187a1f 0%,#27bc32 40%,#059669 75%,#0284c7 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
                  {t("landing.titleLine2")}
                </span>
              </h1>

              <p className="mt-5 max-w-xl leading-relaxed" style={{fontSize:"clamp(1rem,1.8vw,1.175rem)",color:"#5a3d1e"}}>
                {t("landing.subtitle")}
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Link to="/register" className="btn-primary text-base" style={{padding:"0.9rem 2rem",justifyContent:"center"}}>
                  {t("landing.ctaPrimary")} <ArrowRight size={19}/>
                </Link>
                <a href="#features" className="btn-secondary text-base" style={{padding:"0.9rem 2rem",justifyContent:"center"}}>
                  {t("landing.ctaSecondary")}
                </a>
              </div>

              <p className="mt-4 text-sm" style={{color:"rgba(107,82,48,0.55)"}}>{t("landing.trustNote")}</p>

              {/* Stats row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-10">
                {STATS.map((s,i)=>(
                  <div key={i} className="text-center rounded-2xl p-3.5 animate-scale-in"
                    style={{animationDelay:`${i*0.08}s`,background:"rgba(255,255,255,0.82)",border:"1px solid rgba(200,134,30,0.18)",backdropFilter:"blur(10px)",boxShadow:"0 2px 10px rgba(28,20,9,0.07)"}}>
                    <div style={{fontSize:"1.5rem",lineHeight:1,marginBottom:"0.25rem"}}>{s.icon}</div>
                    <p className="font-display font-extrabold" style={{fontSize:"1.5rem",color:s.color,lineHeight:1}}>{s.num}</p>
                    <p className="font-medium mt-1" style={{fontSize:"0.68rem",color:"#6b5230",lineHeight:1.3}}>{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — soil visual */}
            <div className="relative animate-slide-up-fade stagger-2">
              <div className="absolute inset-0 -z-10 scale-90 rounded-3xl" style={{filter:"blur(40px)",background:"radial-gradient(circle,rgba(39,188,50,0.22) 0%,rgba(200,134,30,0.14) 55%,transparent 75%)"}}/>
              <div className="rounded-3xl overflow-hidden" style={{aspectRatio:"1/1",maxWidth:"480px",margin:"0 auto",border:"2px solid rgba(200,134,30,0.25)",boxShadow:"0 32px 80px rgba(28,20,9,0.15),0 8px 32px rgba(39,188,50,0.1)",background:"rgba(255,255,255,0.93)"}}>
                <SoilCrossSection/>
              </div>

              {/* Floating data badges */}
              <div className="absolute animate-float-fast" style={{bottom:"-12px",left:"-16px",animationDelay:"0.4s",background:"rgba(255,255,255,0.97)",border:"1px solid rgba(39,188,50,0.25)",borderRadius:"1rem",padding:"0.75rem 1rem",display:"flex",alignItems:"center",gap:"0.75rem",boxShadow:"0 8px 24px rgba(28,20,9,0.1)",backdropFilter:"blur(16px)"}}>
                <div style={{fontSize:"1.75rem",lineHeight:1}}>🌱</div>
                <div>
                  <p style={{fontWeight:700,fontSize:"0.8rem",color:"#1c1409",margin:0}}>Mitti Swasth Hai</p>
                  <p style={{fontSize:"0.7rem",fontWeight:600,color:"#27bc32",margin:0}}>Grade A · Score 86/100</p>
                </div>
              </div>

              <div className="absolute animate-float" style={{top:"-12px",right:"-16px",animationDelay:"1.1s",background:"rgba(255,255,255,0.97)",border:"1px solid rgba(200,134,30,0.25)",borderRadius:"1rem",padding:"0.75rem 1rem",display:"flex",alignItems:"center",gap:"0.75rem",boxShadow:"0 8px 24px rgba(28,20,9,0.1)",backdropFilter:"blur(16px)"}}>
                <div style={{fontSize:"1.75rem",lineHeight:1}}>💰</div>
                <div>
                  <p style={{fontWeight:700,fontSize:"0.8rem",color:"#1c1409",margin:0}}>Pichhle Mahine</p>
                  <p style={{fontSize:"0.7rem",fontWeight:600,color:"#d97706",margin:0}}>↑ +28% zyada faayda</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wheat field banner — full width */}
        <div className="w-full overflow-hidden" style={{height:"clamp(100px,18vw,180px)",marginTop:"-2px"}}>
          <WheatFieldBanner/>
        </div>
      </section>

      {/* Soil layer divider */}
      <div className="soil-divider"/>

      {/* ═══════ KISAN STORIES ═══════ */}
      <section className="relative py-16 lg:py-20" style={{zIndex:10,background:"linear-gradient(165deg,#fdf8ee 0%,#f5f9f2 100%)"}}>
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-4"
              style={{background:"rgba(200,134,30,0.1)",border:"1px solid rgba(200,134,30,0.25)",fontSize:"0.75rem",fontWeight:800,color:"#875212",letterSpacing:"0.07em",textTransform:"uppercase"}}>
              🌾 Hamare Kisano Ki Awaaz
            </div>
            <h2 className="font-display font-extrabold tracking-tight" style={{fontSize:"clamp(1.75rem,4vw,2.75rem)",color:"#1c1409"}}>
              Unhi ke zabaani suno
            </h2>
            <p className="mt-3 max-w-xl mx-auto" style={{fontSize:"1rem",color:"#6b5230"}}>
              Woh kisan jinhone apni kheti badli, unhi ke alfaaz
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {KISANS.map((k,i)=>(
              <div key={i} className="animate-slide-up-fade" style={{animationDelay:`${i*0.1}s`,height:"100%"}}>
                <KisanCard {...k}/>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ FEATURES ═══════ */}
      <section id="features" className="relative py-16 lg:py-24" style={{zIndex:10}}>
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-4"
              style={{background:"rgba(39,188,50,0.08)",border:"1px solid rgba(39,188,50,0.2)",fontSize:"0.75rem",fontWeight:800,color:"#187a1f",letterSpacing:"0.08em",textTransform:"uppercase"}}>
              🌾 Kheti ke Auzaar
            </div>
            <h2 className="font-display font-extrabold tracking-tight" style={{fontSize:"clamp(1.75rem,4.5vw,3rem)",color:"#1c1409"}}>
              {t("landing.featuresTitle")}
            </h2>
            <p className="mt-3 max-w-2xl mx-auto" style={{fontSize:"1rem",color:"#6b5230"}}>
              {t("landing.featuresSubtitle")}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map(({icon:Icon,key,tag,bg,glow,bd},i)=>(
              <div key={i}
                className="group rounded-2xl p-6 transition-all duration-300 animate-slide-up-fade card-shine cursor-default"
                style={{animationDelay:`${i*0.08}s`,background:"rgba(255,255,255,0.9)",border:"1px solid rgba(220,210,196,0.7)",backdropFilter:"blur(14px)",boxShadow:"0 1px 3px rgba(28,20,9,0.05),0 8px 20px rgba(28,20,9,0.06)"}}
                onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-5px)";e.currentTarget.style.boxShadow=`0 4px 16px rgba(28,20,9,0.08),0 20px 48px ${glow}`;e.currentTarget.style.borderColor=bd;}}
                onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 1px 3px rgba(28,20,9,0.05),0 8px 20px rgba(28,20,9,0.06)";e.currentTarget.style.borderColor="rgba(220,210,196,0.7)";}}>
                <div className="inline-flex items-center rounded-full px-2.5 py-1 mb-4"
                  style={{background:`${glow.replace("0.3","0.12")}`,border:`1px solid ${glow.replace("0.3","0.22")}`,fontSize:"0.65rem",fontWeight:800,color:"#6b5230",letterSpacing:"0.06em"}}>
                  {tag}
                </div>
                <div className="rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                  style={{width:50,height:50,background:bg,boxShadow:`0 4px 16px ${glow}`}}>
                  <Icon size={23} className="text-white" strokeWidth={2.2}/>
                </div>
                <h3 className="font-display font-bold mb-2" style={{fontSize:"1.05rem",color:"#1c1409"}}>
                  {t(`landing.feature${key}Title`)}
                </h3>
                <p style={{fontSize:"0.9rem",color:"#6b5230",lineHeight:1.65}}>
                  {t(`landing.feature${key}Desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ HOW IT WORKS ═══════ */}
      <section id="how-it-works" className="relative py-16 lg:py-24 overflow-hidden"
        style={{background:"linear-gradient(160deg,#1a1208 0%,#0e1a08 50%,#111007 100%)"}}>
        {/* texture */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{backgroundImage:"repeating-linear-gradient(0deg,transparent,transparent 28px,rgba(200,134,30,0.8) 28px,rgba(200,134,30,0.8) 29px)"}}/>
        {/* glow orbs */}
        <div className="absolute rounded-full pointer-events-none" style={{top:"-100px",left:"20%",width:"500px",height:"500px",filter:"blur(80px)",opacity:0.2,background:"radial-gradient(circle,rgba(39,188,50,0.6) 0%,transparent 70%)"}}/>
        <div className="absolute rounded-full pointer-events-none" style={{bottom:"-80px",right:"20%",width:"400px",height:"400px",filter:"blur(80px)",opacity:0.15,background:"radial-gradient(circle,rgba(200,134,30,0.6) 0%,transparent 70%)"}}/>

        <div className="relative max-w-7xl mx-auto px-5 lg:px-10" style={{zIndex:1}}>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-4"
              style={{background:"rgba(39,188,50,0.12)",border:"1px solid rgba(39,188,50,0.25)",fontSize:"0.75rem",fontWeight:800,color:"#4fd458",letterSpacing:"0.08em",textTransform:"uppercase"}}>
              ✅ Teen Aasaan Kadam
            </div>
            <h2 className="font-display font-extrabold text-white tracking-tight" style={{fontSize:"clamp(1.75rem,4.5vw,3rem)"}}>
              {t("landing.howTitle")}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {["step1","step2","step3"].map((key,i)=>(
              <div key={key} className="animate-slide-up-fade" style={{animationDelay:`${i*0.16}s`}}>
                <div className="rounded-2xl font-display font-extrabold flex items-center justify-center mb-5 animate-bounce-soft"
                  style={{width:72,height:72,fontSize:"2rem",background:"linear-gradient(135deg,#fbbf24,#875212)",color:"#1c1409",boxShadow:"0 0 28px rgba(200,134,30,0.5),0 8px 20px rgba(200,134,30,0.22)",animationDelay:`${i*0.28}s`}}>
                  {["📱","🧪","🌾"][i]}
                </div>
                <h3 className="font-display font-bold mb-2.5" style={{fontSize:"1.2rem",color:"#f5e8c8"}}>
                  {t(`landing.${key}Title`)}
                </h3>
                <p style={{fontSize:"0.9375rem",color:"rgba(245,232,200,0.62)",lineHeight:1.7}}>
                  {t(`landing.${key}Desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ CTA ═══════ */}
      <section id="about" className="relative py-16 lg:py-24" style={{zIndex:10}}>
        <div className="max-w-4xl mx-auto px-5 lg:px-10 text-center">
          <div className="rounded-3xl p-0.5" style={{background:"linear-gradient(135deg,#27bc32,#d9a03d,#38bdf8,#27bc32)"}}>
            <div className="rounded-3xl py-14 px-10 lg:px-16" style={{background:"linear-gradient(165deg,#f5f9f2 0%,#fdf8ee 55%,#f5f9f2 100%)"}}>
              <div style={{fontSize:"3.5rem",lineHeight:1,marginBottom:"1rem"}}>🌾</div>
              <h2 className="font-display font-extrabold tracking-tight" style={{fontSize:"clamp(1.75rem,4vw,2.6rem)",color:"#1c1409"}}>
                {t("landing.aboutTitle")}
              </h2>
              <p className="mt-4 max-w-xl mx-auto leading-relaxed" style={{fontSize:"1rem",color:"#6b5230"}}>
                {t("landing.aboutDesc")}
              </p>

              {/* Trust strip */}
              <div className="flex flex-wrap justify-center gap-4 mt-8 mb-8">
                {[["🆓","Bilkul Muft"],["🔒","Data Surakshit"],["📱","Mobile Friendly"],["🗣","9 Bhasha"]].map(([icon,text],i)=>(
                  <div key={i} className="flex items-center gap-1.5" style={{fontSize:"0.875rem",fontWeight:600,color:"#6b5230"}}>
                    <span>{icon}</span>{text}
                  </div>
                ))}
              </div>

              <Link to="/register" className="inline-flex items-center gap-2.5 rounded-xl font-bold transition-all duration-200 hover:scale-105 hover:-translate-y-0.5"
                style={{padding:"1rem 2.5rem",fontSize:"1.0625rem",background:"linear-gradient(135deg,#fbbf24,#d97706)",color:"#1c1409",boxShadow:"0 4px 20px rgba(200,134,30,0.45)"}}>
                {t("landing.aboutCta")} <ArrowRight size={20}/>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="relative py-8" style={{zIndex:10,borderTop:"1px solid rgba(200,134,30,0.18)",background:"rgba(255,255,255,0.65)",backdropFilter:"blur(20px)"}}>
        <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{background:"linear-gradient(135deg,#d9a03d,#875212)",fontSize:"1rem"}}>🌾</div>
            <p className="text-sm font-semibold" style={{color:"#6b5230"}}>© {new Date().getFullYear()} {t("app.name")}</p>
          </div>
          <p className="text-sm" style={{color:"rgba(107,82,48,0.6)"}}>Bharat ke kisan ke liye, pyaar se 🙏</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
