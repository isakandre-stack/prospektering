// Bytter Logg inn med Min side / Logg ut når brukeren er innlogget og godkjent.
(function(){
  var s=document.createElement("script");
  s.src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
  s.onload=async function(){
    try{
      var sb=supabase.createClient("https://lvhlslkiaazuytezajsw.supabase.co","sb_publishable_FsGNBrVWfEYf4O0a6A3dTw_DiW7YITe",{auth:{storage:window.sessionStorage}});
      window._sb=sb;
      var r=await sb.auth.getSession(); var session=r.data.session;
      if(!session) return;
      var p=await sb.from("profiles").select("approved").eq("email",session.user.email).single();
      if(!(p.data&&p.data.approved)) return;
      document.querySelectorAll("[data-auth=out]").forEach(function(e){e.style.display="none"});
      document.querySelectorAll("[data-auth=in]").forEach(function(e){e.style.display=""});
      document.dispatchEvent(new CustomEvent("dialr:innlogget"));
    }catch(e){}
  };
  document.head.appendChild(s);
})();
async function doLogout(){ if(window._sb) await window._sb.auth.signOut(); window.location.reload(); }
