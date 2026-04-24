let e=async(e,t)=>{try{let i=await fetch(`https://pixabay.com/api/?key=55316744-d36208193e3c53252b47581ad&image_type=photo&orientation=horizontal&q=${e}&page=${t}&per_page=12`);if(!i.ok)throw Error("there is mistake in request");return await i.json()}catch(e){console.error(e)}},t=e=>`<li class="photo-card">
          <img src="${e.webformatURL}" alt="photo" />
          <div class="stats">
              <p class="stats-item">
                  <i class="material-icons">thumb_up</i>${e.likes}
              </p>
              <p class="stats-item">
                  <i class="material-icons">visibility</i>${e.views}
              </p>
              <p class="stats-item">
                  <i class="material-icons">comment</i>${e.comments}
              </p>
              <p class="stats-item">
                  <i class="material-icons">cloud_download</i>${e.downloads}
              </p>
          </div>
      </li>`,i=1,o=document.querySelector(".gallery"),a=document.querySelector(".search-form"),s=document.querySelector(".loadmore"),n=null,r=function(e,t){var i,o=t||{},a=o.noTrailing,s=void 0!==a&&a,n=o.noLeading,r=void 0!==n&&n,c=o.debounceMode,l=void 0===c?void 0:c,d=!1,m=0;function p(){i&&clearTimeout(i)}function u(){for(var t=arguments.length,o=Array(t),a=0;a<t;a++)o[a]=arguments[a];var n=this,c=Date.now()-m;function u(){m=Date.now(),e.apply(n,o)}function y(){i=void 0}!d&&(r||!l||i||u(),p(),void 0===l&&c>500?r?(m=Date.now(),s||(i=setTimeout(l?y:u,500))):u():!0!==s&&(i=setTimeout(l?y:u,void 0===l?500-c:500)))}return u.cancel=function(e){var t=(e||{}).upcomingOnly;p(),d=!(void 0!==t&&t)},u}(async a=>{if(a)try{n=a,console.log(a),o.innerHTML=(await e(a,i)).hits.map(e=>t(e)).join(""),s.style.display="block"}catch(e){console.error("sorry there is error",e)}else o.innerHTML="",s.style.display="none"},{debounceMode:false}),c=async(i,a)=>{let s=(await e(i,a)).hits.map(e=>t(e)).join("");o.insertAdjacentHTML("beforeend",s)};a.addEventListener("input",e=>{i=1,r(e.target.value)}),s.addEventListener("click",()=>{i++,c(n,i)});
//# sourceMappingURL=miniprojectcourse.eb7172ae.js.map
