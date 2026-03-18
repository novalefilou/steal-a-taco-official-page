import { useState } from "react";

const generateCaptcha = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let captcha = '';
  for (let i = 0; i < 5; i++) captcha += chars[Math.floor(Math.random() * chars.length)];
  return captcha;
};

export default function App() {
  const [step, setStep] = useState(0); // 0 = CAPTCHA, 1 = règles, 2 = accueil
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showAdminForm, setShowAdminForm] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [captchaInput, setCaptchaInput] = useState("");
  const [blogs, setBlogs] = useState([]);
  const [liveStreamUrl, setLiveStreamUrl] = useState("");

  // Champs formulaire admin
  const [blogTitle, setBlogTitle] = useState("");
  const [blogContent, setBlogContent] = useState("");
  const [blogImageUrl, setBlogImageUrl] = useState("");
  const [newStreamUrl, setNewStreamUrl] = useState("");

  // Login admin
  const handleLoginSubmit = () => {
    if (passwordInput === "Celia@09tom@08") {
      setIsAdmin(true);
      setShowLogin(false);
      setShowAdminForm(true);
      setPasswordInput("");
    } else {
      alert("Mot de passe incorrect");
    }
  };

  // Ajouter un blog
  const handleAddBlog = () => {
    if (!blogTitle || !blogContent) return alert("Titre et contenu obligatoires");
    const newBlog = { title: blogTitle, content: blogContent, imageUrl: blogImageUrl };
    setBlogs([newBlog, ...blogs]);
    setBlogTitle(""); setBlogContent(""); setBlogImageUrl("");
  };

  // Ajouter un stream
  const handleAddStream = () => {
    if (!newStreamUrl) return alert("URL du stream obligatoire");
    setLiveStreamUrl(newStreamUrl);
    setNewStreamUrl("");
  };

  // 0 - CAPTCHA
  if (step === 0) return (
    <div style={{minHeight:'100vh', background:'linear-gradient(to bottom right, #fff9c4, #ffcc80, #ffe082)', display:'flex', justifyContent:'center', alignItems:'center'}}>
      <div style={{background:'white', padding:'2rem', borderRadius:'2rem', textAlign:'center', boxShadow:'0 0 15px rgba(0,0,0,0.2)'}}>
        <h1 style={{color:'#f57c00', fontSize:'2rem', marginBottom:'1rem'}}>🌮 CAPTCHA Anti-Bot 🌮</h1>
        <div style={{marginBottom:'1rem'}}>
          <span style={{background:'#fb8c00', color:'#fffde7', fontWeight:'bold', fontSize:'1.5rem', padding:'0.5rem 1rem', borderRadius:'0.5rem'}}>{captcha}</span>
          <button style={{marginLeft:'0.5rem'}} onClick={()=>setCaptcha(generateCaptcha())}>🔄</button>
        </div>
        <input placeholder="Tapez le captcha ici" value={captchaInput} onChange={(e)=>setCaptchaInput(e.target.value.toUpperCase())} style={{padding:'0.5rem', width:'100%', marginBottom:'1rem'}}/>
        <button style={{width:'100%', padding:'0.5rem', background:'#ffee58', color:'#f57c00', fontWeight:'bold', border:'none', borderRadius:'0.5rem'}} onClick={()=>captchaInput===captcha?setStep(1):alert('Captcha incorrect !')}>Valider</button>
      </div>
    </div>
  );

  // 1 - Règles
  if (step === 1) return (
    <div style={{minHeight:'100vh', background:'linear-gradient(to bottom right, #fff9c4, #ffcc80, #ffe082)', display:'flex', justifyContent:'center', alignItems:'center'}}>
      <div style={{background:'white', padding:'2rem', borderRadius:'2rem', textAlign:'center', boxShadow:'0 0 15px rgba(0,0,0,0.2)'}}>
        <h1 style={{color:'#f57c00', fontSize:'2rem', marginBottom:'1rem'}}>🌮 RÈGLES 🌮</h1>
        <p style={{color:'#fdd835', fontWeight:'bold', marginBottom:'1rem'}}>PAS DE SCAM NI D'INSULTES</p>
        <button style={{width:'100%', padding:'0.5rem', background:'#ffee58', color:'#f57c00', fontWeight:'bold', border:'none', borderRadius:'0.5rem'}} onClick={()=>setStep(2)}>J'ai lu et accepté</button>
      </div>
    </div>
  );

  // 2 - Accueil
  return (
    <div style={{minHeight:'100vh', background:'linear-gradient(to bottom right, #fff9c4, #ffcc80, #ffe082)', padding:'2rem', position:'relative'}}>
      
      {/* Bouton admin */}
      <div style={{position:'absolute', top:'1rem', left:'1rem'}}>
        {!isAdmin ? (
          <button style={{background:'#ffee58', color:'#f57c00', fontWeight:'bold', padding:'0.5rem', border:'none', borderRadius:'0.5rem'}} onClick={()=>setShowLogin(!showLogin)}>Login Admin</button>
        ):(
          <button style={{background:'#ffee58', color:'#f57c00', fontWeight:'bold', padding:'0.5rem', border:'none', borderRadius:'0.5rem'}} onClick={()=>setShowAdminForm(!showAdminForm)}>Admin 🌮</button>
        )}
      </div>

      {/* Login admin */}
      {showLogin && !isAdmin && (
        <div style={{position:'absolute', top:'4rem', left:'1rem', background:'white', padding:'0.5rem', borderRadius:'0.5rem', boxShadow:'0 0 10px rgba(0,0,0,0.2)', display:'flex', gap:'0.5rem'}}>
          <input type="password" placeholder="Mot de passe admin" value={passwordInput} onChange={e=>setPasswordInput(e.target.value)} />
          <button onClick={handleLoginSubmit}>Login</button>
        </div>
      )}

      <h1 style={{textAlign:'center', fontSize:'2.5rem', color:'#f57c00', marginBottom:'2rem'}}>🌮 Bienvenue 🌮</h1>
      <div style={{display:'flex', justifyContent:'center', gap:'1rem', marginBottom:'2rem'}}>
        <button style={{padding:'0.5rem 1rem', background:'#ffee58', color:'#f57c00', fontWeight:'bold', border:'none', borderRadius:'0.5rem'}} onClick={()=>setStep(3)}>Voir Blogs 🌮</button>
        <button style={{padding:'0.5rem 1rem', background:'#ffee58', color:'#f57c00', fontWeight:'bold', border:'none', borderRadius:'0.5rem'}} onClick={()=>setStep(4)}>Voir Streams 🌮</button>
      </div>

      {/* Formulaire Admin */}
      {showAdminForm && (
        <div style={{background:'white', padding:'1rem', borderRadius:'1rem', maxWidth:'400px', margin:'0 auto', boxShadow:'0 0 15px rgba(0,0,0,0.2)'}}>
          <h2 style={{color:'#f57c00', fontWeight:'bold', marginBottom:'1rem'}}>🌮 Admin Panel 🌮</h2>
          <div>
            <h3 style={{color:'#fdd835'}}>Ajouter un blog</h3>
            <input placeholder="Titre" value={blogTitle} onChange={e=>setBlogTitle(e.target.value)} style={{width:'100%', marginBottom:'0.5rem'}}/>
            <textarea placeholder="Contenu" value={blogContent} onChange={e=>setBlogContent(e.target.value)} style={{width:'100%', marginBottom:'0.5rem'}}/>
            <input placeholder="URL image (optionnel)" value={blogImageUrl} onChange={e=>setBlogImageUrl(e.target.value)} style={{width:'100%', marginBottom:'0.5rem'}}/>
            <button style={{width:'100%', padding:'0.5rem', background:'#ffee58', color:'#f57c00', fontWeight:'bold', border:'none', borderRadius:'0.5rem', marginBottom:'1rem'}} onClick={handleAddBlog}>Publier Blog 🌮</button>
          </div>
          <div>
            <h3 style={{color:'#fdd835'}}>Ajouter un Stream</h3>
            <input placeholder="URL du stream" value={newStreamUrl} onChange={e=>setNewStreamUrl(e.target.value)} style={{width:'100%', marginBottom:'0.5rem'}}/>
            <button style={{width:'100%', padding:'0.5rem', background:'#ffee58', color:'#f57c00', fontWeight:'bold', border:'none', borderRadius:'0.5rem'}} onClick={handleAddStream}>Publier Stream 🌮</button>
          </div>
        </div>
      )}

      {/* Blogs */}
      {step===3 && (
        <div style={{marginTop:'2rem'}}>
          <button style={{marginBottom:'1rem', padding:'0.5rem', background:'#ffee58', color:'#f57c00', border:'none', borderRadius:'0.5rem'}} onClick={()=>setStep(2)}>⬅ Retour à l'accueil</button>
          <h2 style={{color:'#f57c00', fontSize:'2rem', textAlign:'center', marginBottom:'1rem'}}>🌮 Mes Blogs 🌮</h2>
          {blogs.length===0?<p style={{textAlign:'center', color:'#f57c00'}}>Aucun blog pour le moment...</p>:
            blogs.map((b,i)=>(
              <div key={i} style={{background:'white', padding:'1rem', borderRadius:'1rem', marginBottom:'1rem', boxShadow:'0 0 10px rgba(0,0,0,0.2)'}}>
                <h3 style={{color:'#f57c00'}}>{b.title} 🌮</h3>
                <p style={{color:'#fdd835'}}>{b.content}</p>
                {b.imageUrl && <img src={b.imageUrl} alt="Blog" style={{width:'100%', borderRadius:'0.5rem', marginTop:'0.5rem'}} />}
              </div>
            ))
          }
        </div>
      )}

      {/* Streams */}
      {step===4 && (
        <div style={{marginTop:'2rem'}}>
          <button style={{marginBottom:'1rem', padding:'0.5rem', background:'#ffee58', color:'#f57c00', border:'none', borderRadius:'0.5rem'}} onClick={()=>setStep(2)}>⬅ Retour à l'accueil</button>
          <h2 style={{color:'#f57c00', fontSize:'2rem', textAlign:'center', marginBottom:'1rem'}}>🌮 Mes Streams/Live 🌮</h2>
          {liveStreamUrl?<iframe src={liveStreamUrl} title="Live Stream" style={{width:'100%', height:'300px', borderRadius:'1rem'}}></iframe>:
            <p style={{textAlign:'center', color:'#f57c00'}}>Aucun stream en ligne pour le moment...</p>}
        </div>
      )}

    </div>
  );
}
