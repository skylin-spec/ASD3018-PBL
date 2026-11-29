// 1. ORGAN BUBBLE DATA (Bilingual EN + ZH)
    const organDetails = {
      mouth: {
        tag: "Organ 01 • Entry Gate",
        title: "Mouth & Salivary Glands",
        zhTitle: "口腔與唾液腺 • 美食粉碎機",
        descEn: "Your teeth mechanically chew food into smaller pieces while salivary glands release saliva containing salivary amylase—starting carbohydrate digestion right away!",
        descZh: "牙齒負責把食物嚼碎（機械性消化），同時唾液腺分泌含有「唾液澱粉酶」的口水，第一時間開始把澱粉分解成麥芽糖！",
        tip: "Chew each bite 20–30 times! Slower eating makes your stomach's job much easier. / 每口食物細嚼慢嚥，能大幅減輕胃部負擔！",
        svg: `<svg viewBox="0 0 64 64" class="w-28 h-28"><ellipse cx="32" cy="34" rx="22" ry="16" fill="#fb7185" stroke="#18181b" stroke-width="3"/><path d="M16 32 Q32 46 48 32" fill="#be123c"/><rect x="23" y="21" width="6" height="6" rx="1.5" fill="#fff" stroke="#18181b" stroke-width="2"/><rect x="30" y="21" width="6" height="6" rx="1.5" fill="#fff" stroke="#18181b" stroke-width="2"/><rect x="37" y="21" width="6" height="6" rx="1.5" fill="#fff" stroke="#18181b" stroke-width="2"/><ellipse cx="32" cy="41" rx="9" ry="5" fill="#fda4af"/></svg>`
      },
      esophagus: {
        tag: "Organ 02 • Express Slide",
        title: "Esophagus",
        zhTitle: "食道 • 蠕動滑梯通道",
        descEn: "A muscular tube about 25 cm long that uses wave-like muscle squeezes called peristalsis to push swallowed food smoothly into the stomach—even if you're upside down!",
        descZh: "一條約 25 厘米長的肌肉管道，透過規律的波浪式收縮（蠕動 Peristalsis），把食物團順利推進胃部，就算倒立也能把食物送進胃裡！",
        tip: "Stay upright for 30 minutes after meals so the lower esophageal sphincter keeps acid safely in the stomach. / 飯後保持直立 30 分鐘，有助預防胃酸倒流！",
        svg: `<svg viewBox="0 0 64 64" class="w-28 h-28"><path d="M26 10 C26 24, 38 38, 34 54" fill="none" stroke="#f97316" stroke-width="14" stroke-linecap="round"/><path d="M26 10 C26 24, 38 38, 34 54" fill="none" stroke="#fdba74" stroke-width="6" stroke-linecap="round" stroke-dasharray="4 6"/><circle cx="28" cy="26" r="2.5" fill="#18181b"/><circle cx="35" cy="27" r="2.5" fill="#18181b"/><path d="M29 31 Q32 34 34 31" fill="none" stroke="#18181b" stroke-width="2" stroke-linecap="round"/></svg>`
      },
      stomach: {
        tag: "Organ 03 • Acid Mixer",
        title: "Stomach",
        zhTitle: "胃部 • 強力胃酸攪拌機",
        descEn: "The stomach churns food with gastric juice (hydrochloric acid + pepsin enzyme). HCl kills harmful microbes and activates pepsin to break proteins down into creamy chyme.",
        descZh: "胃部不斷蠕動攪拌食物，並分泌含有鹽酸（HCl）與胃蛋白酶（Pepsin）的胃液，殺滅細菌並把蛋白質分解成濃稠的「食糜」。",
        tip: "Don't skip meals! Regular meal times keep gastric acid balanced and protect your stomach lining. / 定時進食能維持胃酸平衡，保護胃黏膜！",
        svg: `<svg viewBox="0 0 64 64" class="w-28 h-28"><path d="M26 12 C44 10, 54 28, 46 44 C38 56, 16 52, 16 38 C16 30, 24 26, 26 12 Z" fill="#f472b6" stroke="#18181b" stroke-width="3"/><circle cx="29" cy="34" r="2.8" fill="#18181b"/><circle cx="39" cy="34" r="2.8" fill="#18181b"/><path d="M31 39 Q34 43 37 39" fill="none" stroke="#18181b" stroke-width="2.4" stroke-linecap="round"/></svg>`
      },
      liver: {
        tag: "Organ 04 • Fat Helper",
        title: "Liver & Gallbladder",
        zhTitle: "肝臟與膽囊 • 膽汁乳化雙拍檔",
        descEn: "The liver produces green-gold bile, and the gallbladder stores and concentrates it. When you eat fatty foods, bile squirts into the small intestine to emulsify large fat droplets.",
        descZh: "肝臟負責製造膽汁，膽囊則像小水庫般儲存並濃縮膽汁。當吃下油膩食物時，膽汁會排入小腸，把大油滴乳化成微細油滴方便消化！",
        tip: "Choose healthy unsaturated fats (like avocado & olive oil) and limit deep-fried foods to prevent gallstones. / 多攝取健康油脂、少吃油炸食物，有助預防膽結石！",
        svg: `<svg viewBox="0 0 64 64" class="w-28 h-28"><path d="M10 34 Q24 14 54 22 Q48 44 16 46 Q8 42 10 34 Z" fill="#ea580c" stroke="#18181b" stroke-width="3"/><circle cx="42" cy="44" r="7" fill="#4ade80" stroke="#18181b" stroke-width="2.5"/><circle cx="24" cy="30" r="2.4" fill="#fff"/><circle cx="33" cy="30" r="2.4" fill="#fff"/><path d="M26 35 Q28.5 38 31 35" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`
      },
      pancreas: {
        tag: "Organ 05 • Enzyme Master",
        title: "Pancreas",
        zhTitle: "胰臟 • 全能消化酵素專家",
        descEn: "Tucked behind the stomach, the pancreas secretes bicarbonate to neutralize stomach acid plus a powerhouse trio of enzymes (amylase, protease, lipase) for all food types!",
        descZh: "躲在胃部後方的胰臟會分泌碳酸氫鹽中和胃酸，並釋放澱粉酶、蛋白酶和脂肪酶三大消化酵素，一次過分解碳水化合物、蛋白質與脂肪！",
        tip: "Balanced sugar intake and staying active keep your pancreas happy both for digestion and blood sugar control. / 均衡飲食與適量運動能同時保護胰臟的消化與血糖調節功能！",
        svg: `<svg viewBox="0 0 64 64" class="w-28 h-28"><path d="M10 38 Q26 22 54 28 Q46 46 14 44 Z" fill="#facc15" stroke="#18181b" stroke-width="3"/><circle cx="28" cy="34" r="2.4" fill="#18181b"/><circle cx="37" cy="34" r="2.4" fill="#18181b"/><path d="M30 39 Q32.5 42 35 39" fill="none" stroke="#18181b" stroke-width="2" stroke-linecap="round"/></svg>`
      },
      small_intestine: {
        tag: "Organ 06 • Nutrient Hub",
        title: "Small Intestine",
        zhTitle: "小腸 • 6米超級營養吸收站",
        descEn: "Over 90% of nutrient absorption happens here! Millions of tiny finger-like villi and microvilli give the small intestine the surface area of a tennis court to absorb glucose, amino acids, and fatty acids.",
        descZh: "超過 90% 的營養都在這裡吸收！小腸內壁佈滿數百萬個指狀「絨毛」，展開面積大如網球場，能把葡萄糖、胺基酸和脂肪酸送進血液與淋巴！",
        tip: "Eat colorful fruits, veggies, and fermented yogurt to nourish your gut lining and friendly microbes! / 多吃蔬果和乳酪，能讓小腸絨毛與腸道益生菌保持活力！",
        svg: `<svg viewBox="0 0 64 64" class="w-28 h-28"><path d="M16 20 Q48 20 32 32 Q16 44 48 44" fill="none" stroke="#18181b" stroke-width="13" stroke-linecap="round"/><path d="M16 20 Q48 20 32 32 Q16 44 48 44" fill="none" stroke="#f472b6" stroke-width="8" stroke-linecap="round"/><circle cx="28" cy="31" r="2.4" fill="#18181b"/><circle cx="36" cy="31" r="2.4" fill="#18181b"/></svg>`
      },
      large_intestine: {
        tag: "Organ 07 • Water Recycler",
        title: "Large Intestine",
        zhTitle: "大腸 • 水分回收與益生菌基地",
        descEn: "The large intestine absorbs remaining water and electrolytes from undigested food, hosts trillions of helpful gut bacteria that make vitamins, and shapes solid stool for elimination.",
        descZh: "大腸負責吸收食物殘渣中剩餘的水分和電解質，同時住著數萬億個有益腸道菌（幫忙製造維他命），最後把殘渣塑形成糞便排出體外。",
        tip: "Drink 6–8 glasses of water daily and eat high-fiber whole grains for smooth, comfortable bathroom visits! / 每天喝足夠水分並攝取膳食纖維，排便自然順暢無阻！",
        svg: `<svg viewBox="0 0 64 64" class="w-28 h-28"><path d="M16 48 L16 18 L48 18 L48 48 L32 54" fill="none" stroke="#18181b" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 48 L16 18 L48 18 L48 48 L32 54" fill="none" stroke="#34d399" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="28" cy="18" r="2.4" fill="#18181b"/><circle cx="36" cy="18" r="2.4" fill="#18181b"/></svg>`
      }
    };

    function openOrganDetail(organKey) {
      const data = organDetails[organKey];
      if (!data) return;

      document.getElementById('detail-organ-art').innerHTML = data.svg;
      document.getElementById('detail-organ-tag').textContent = data.tag;
      document.getElementById('detail-organ-title').textContent = data.title;
      document.getElementById('detail-organ-zh-title').textContent = data.zhTitle;
      document.getElementById('detail-organ-desc-en').textContent = data.descEn;
      document.getElementById('detail-organ-desc-zh').textContent = data.descZh;
      document.getElementById('detail-organ-tip').textContent = data.tip;

      const overlay = document.getElementById('organ-detail-overlay');
      overlay.classList.remove('hidden-overlay');
      overlay.classList.add('visible-overlay');
    }

    function closeOrganDetail() {
      const overlay = document.getElementById('organ-detail-overlay');
      overlay.classList.remove('visible-overlay');
      overlay.classList.add('hidden-overlay');
    }

    // 2. DISEASE DROPDOWN & MODAL DATA
    const diseaseData = {
      disease1: {
        icon: "🔥",
        badge: "Disease 1 • Upper GI Tract",
        title: "GERD (Gastroesophageal Reflux Disease) 胃酸倒流",
        patho: "When the lower esophageal sphincter relaxes abnormally, acidic stomach contents flow back into the esophagus, causing heartburn, sour regurgitation, and mucosal irritation. / 當下食道括約肌異常鬆弛時，胃酸會逆流進入食道，引起火燒心、反酸及食道黏膜發炎。",
        med: "Antacids quickly neutralize existing stomach acid; H2-receptor blockers (e.g., Famotidine) and Proton Pump Inhibitors (e.g., Omeprazole) reduce acid production so the esophagus can heal. / 制酸劑能快速中和胃酸；H2受體阻斷劑及質子泵抑制劑（如 Omeprazole）則從源頭減少胃酸分泌，讓食道黏膜修復。"
      },
      disease2: {
        icon: "🪨",
        badge: "Disease 2 • Hepatobiliary System",
        title: "Gallstones (Cholelithiasis) 膽結石",
        patho: "Hardened deposits (often cholesterol) form inside the gallbladder. If a stone blocks the bile duct, bile cannot reach the small intestine smoothly, triggering right-upper abdominal pain after fatty meals. / 膽囊內膽固醇或膽色素結晶形成結石；若堵塞膽管，膽汁無法順利排入小腸乳化脂肪，進食油膩食物後容易引發右上腹劇痛。",
        med: "Ursodeoxycholic acid (UDCA) can gradually dissolve small cholesterol gallstones by reducing cholesterol saturation in bile, alongside pain management and low-fat dietary adjustments. / 熊去氧膽酸（UDCA）可降低膽汁中的膽固醇飽和度，逐步溶解小型膽固醇結石，並配合低脂飲食與止痛藥物管理症狀。"
      }
    };

    function toggleDiseaseDropdown() {
      const dd = document.getElementById('disease-dropdown');
      dd.classList.toggle('open');
    }

    document.addEventListener('click', (e) => {
      const dd = document.getElementById('disease-dropdown');
      if (dd && !dd.contains(e.target)) {
        dd.classList.remove('open');
      }
    });

    function openDiseaseModal(key) {
      const d = diseaseData[key];
      if (!d) return;
      document.getElementById('disease-modal-icon').textContent = d.icon;
      document.getElementById('disease-modal-badge').textContent = d.badge;
      document.getElementById('disease-modal-title').textContent = d.title;
      document.getElementById('disease-modal-patho').textContent = d.patho;
      document.getElementById('disease-modal-med').textContent = d.med;

      const modal = document.getElementById('disease-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.getElementById('disease-dropdown').classList.remove('open');
    }

    function closeDiseaseModal() {
      const modal = document.getElementById('disease-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    // 3. CHECK OUT ROAD OF THE FOOD SIMULATOR (Bilingual + Poop Finale)
    const digestionRoadData = {
      carb: {
        label: "Bread 麵包 (Carbs)",
        emoji: "🍞",
        color: "#f59e0b",
        steps: [
          {
            badge: "Step 1 • Mouth 口腔",
            title: "Chewing & Salivary Amylase",
            zhTitle: "牙齒咀嚼與唾液澱粉酶啟動",
            descEn: "Teeth grind bread into a soft bolus while salivary amylase begins breaking complex starch chains into sweeter maltose sugars.",
            descZh: "牙齒把麵包磨碎成食團，同時唾液中的「唾液澱粉酶」開始把長鏈澱粉分解成較短的麥芽糖！",
            x: 150, y: 58
          },
          {
            badge: "Step 2 • Esophagus 食道",
            title: "Wave-Like Peristalsis Slide",
            zhTitle: "食道蠕動波浪推進",
            descEn: "Smooth muscles in the esophagus squeeze rhythmically in peristaltic waves, sliding the bread bolus safely down into the stomach.",
            descZh: "食道平滑肌產生規律的波浪式收縮（蠕動），把麵包食團順暢地送進胃部！",
            x: 150, y: 108
          },
          {
            badge: "Step 3 • Stomach 胃部",
            title: "Acidic Churning into Chyme",
            zhTitle: "胃酸攪拌成食糜",
            descEn: "Gastric hydrochloric acid (HCl) lowers the pH, pausing salivary amylase while churning the food into liquid chyme.",
            descZh: "胃部鹽酸降低酸鹼值，暫停唾液澱粉酶的作用，同時把食物攪拌成均勻的半流質「食糜」。",
            x: 162, y: 178
          },
          {
            badge: "Step 4 • Small Intestine 小腸",
            title: "Glucose Breakdown & Villi Absorption",
            zhTitle: "徹底分解為葡萄糖並由絨毛吸收",
            descEn: "Pancreatic amylase and brush-border maltase turn starch into pure glucose, which absorbs through intestinal villi into the bloodstream for energy!",
            descZh: "胰澱粉酶與小腸刷狀緣酵素把碳水化合物分解成「葡萄糖」，透過小腸絨毛吸收入血液提供能量！",
            x: 150, y: 272
          },
          {
            badge: "Step 5 • Large Intestine 大腸",
            title: "Water Recovery & Waste Exit!",
            zhTitle: "水分回收與順利排出廢物！",
            descEn: "Remaining water and minerals are absorbed in the large intestine, leaving undigested fiber to exit cleanly as stool. Mission complete!",
            descZh: "大腸回收剩餘水分與電解質，無法消化的膳食纖維形成糞便排出體外。消化任務大功告成！",
            x: 150, y: 325
          }
        ]
      },
      protein: {
        label: "Steak 牛排 (Protein)",
        emoji: "🥩",
        color: "#f43f5e",
        steps: [
          {
            badge: "Step 1 • Mouth 口腔",
            title: "Mechanical Grinding & Lubrication",
            zhTitle: "強力咀嚼與唾液潤滑",
            descEn: "Molars tear and grind steak fibers into smaller fragments coated with saliva so they are easy to swallow.",
            descZh: "臼齒用力把牛排纖維磨碎成細小肉塊，並裹上唾液方便吞嚥。",
            x: 150, y: 58
          },
          {
            badge: "Step 2 • Esophagus 食道",
            title: "Peristalsis Transport",
            zhTitle: "食道蠕動向下輸送",
            descEn: "Coordinated muscle contractions push the protein-rich bolus down the esophagus through the cardiac sphincter.",
            descZh: "食道肌肉協調收縮，把富含蛋白質的食團推過賁門進入胃部。",
            x: 150, y: 108
          },
          {
            badge: "Step 3 • Stomach 胃部",
            title: "HCl Unfolding & Pepsin Digestion",
            zhTitle: "胃酸展開蛋白質與胃蛋白酶切割",
            descEn: "Stomach HCl unfolds tightly coiled steak proteins and activates pepsin, snipping proteins into shorter polypeptide chains!",
            descZh: "胃酸把緊密摺疊的蛋白質展開，並激活「胃蛋白酶（Pepsin）」，把大分子蛋白質剪成較短的多肽鏈！",
            x: 162, y: 178
          },
          {
            badge: "Step 4 • Small Intestine 小腸",
            title: "Amino Acid Absorption into Blood",
            zhTitle: "分解成胺基酸並吸收入血",
            descEn: "Pancreatic trypsin, chymotrypsin, and peptidases break polypeptides into individual amino acids—absorbed into blood to build muscles!",
            descZh: "胰蛋白酶與腸道肽酶把多肽徹底分解成單個「胺基酸」，經小腸絨毛吸收送往全身修復與建造肌肉！",
            x: 150, y: 272
          },
          {
            badge: "Step 5 • Large Intestine 大腸",
            title: "Fluid Balance & Waste Elimination!",
            zhTitle: "回收水分與排出殘渣！",
            descEn: "Water and ions are reclaimed in the large intestine, and leftover residue is eliminated smoothly. Mission complete!",
            descZh: "大腸回收水分和離子，剩餘的食物殘渣順利排出體外。消化任務圓滿完成！",
            x: 150, y: 325
          }
        ]
      },
      fat: {
        label: "Avocado 牛油果 (Lipids)",
        emoji: "🥑",
        color: "#10b981",
        steps: [
          {
            badge: "Step 1 • Mouth 口腔",
            title: "Creamy Mixing & Bolus Formation",
            zhTitle: "咀嚼混合形成食團",
            descEn: "Chewing mashes creamy avocado with saliva into a smooth bolus ready for swallowing.",
            descZh: "咀嚼把滑順的牛油果與唾液混合成柔軟食團，準備吞嚥。",
            x: 150, y: 58
          },
          {
            badge: "Step 2 • Esophagus 食道",
            title: "Smooth Esophageal Transit",
            zhTitle: "食道平穩滑行",
            descEn: "Peristaltic waves guide the lipid-rich bolus down the esophagus into the stomach.",
            descZh: "食道蠕動波引導富含健康油脂的食團進入胃部。",
            x: 150, y: 108
          },
          {
            badge: "Step 3 • Stomach 胃部",
            title: "Gentle Churning into Chyme",
            zhTitle: "溫和攪拌成食糜",
            descEn: "Stomach contractions mix fats into chyme and release it slowly into the small intestine so enzymes aren't overwhelmed.",
            descZh: "胃部收縮把油脂混合成食糜，並分批緩慢送入小腸，讓後續酵素有充足時間處理。",
            x: 162, y: 178
          },
          {
            badge: "Step 4 • Small Intestine 小腸",
            title: "Bile Emulsification & Lipase Action",
            zhTitle: "膽汁乳化油脂與脂肪酶分解",
            descEn: "Green bile salts emulsify large fat globules into tiny droplets; pancreatic lipase produces fatty acids & monoglycerides absorbed into lacteals!",
            descZh: "膽汁鹽把大油滴乳化成微細油珠，接著「胰脂肪酶」分解出脂肪酸與單酸甘油酯，經小腸乳糜管吸收！",
            x: 150, y: 272
          },
          {
            badge: "Step 5 • Large Intestine 大腸",
            title: "Water Absorption & Final Exit!",
            zhTitle: "吸收水分與最後排出！",
            descEn: "The large intestine absorbs remaining water while indigestible fiber exits cleanly. Mission complete!",
            descZh: "大腸吸收剩餘水分，無法消化的纖維素順利排出體外。消化任務大功告成！",
            x: 150, y: 325
          }
        ]
      }
    };

    let activeFoodType = null;
    let currentStepIdx = -1;
    let simInterval = null;
    let poopTimeout = null;

    const bolusGroup = document.getElementById('food-bolus-group');
    const bolusCircle = document.getElementById('bolus-circle');
    const bolusEmoji = document.getElementById('bolus-emoji');
    const statusPill = document.getElementById('sim-status-pill');
    const dropZone = document.getElementById('sim-drop-zone');

    // Attach drag & click events to food cards
    document.querySelectorAll('.food-card-btn').forEach(card => {
      card.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', card.dataset.type);
      });
      card.addEventListener('click', () => {
        startFoodRoadAnimation(card.dataset.type);
      });
    });

    dropZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropZone.classList.add('drag-over');
    });

    dropZone.addEventListener('dragleave', () => {
      dropZone.classList.remove('drag-over');
    });

    dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropZone.classList.remove('drag-over');
      const type = e.dataTransfer.getData('text/plain');
      if (type && digestionRoadData[type]) {
        startFoodRoadAnimation(type);
      }
    });

    function startFoodRoadAnimation(type) {
      if (simInterval) clearInterval(simInterval);
      if (poopTimeout) clearTimeout(poopTimeout);
      hidePoopFinale();

      activeFoodType = type;
      currentStepIdx = 0;

      // Highlight selected food button
      document.querySelectorAll('.food-card-btn').forEach(btn => {
        btn.classList.toggle('selected-food', btn.dataset.type === type);
      });

      const foodObj = digestionRoadData[type];
      bolusCircle.setAttribute('fill', foodObj.color);
      bolusEmoji.textContent = foodObj.emoji;
      bolusGroup.style.opacity = '1';
      document.getElementById('sim-food-tag').textContent = foodObj.label;

      renderSimulationStep(0);

      simInterval = setInterval(() => {
        currentStepIdx++;
        if (currentStepIdx < foodObj.steps.length) {
          renderSimulationStep(currentStepIdx);
        } else {
          clearInterval(simInterval);
          triggerPoopFinale();
        }
      }, 2100);
    }

    function renderSimulationStep(idx) {
      if (!activeFoodType) return;
      const foodObj = digestionRoadData[activeFoodType];
      const step = foodObj.steps[idx];

      // Smoothly move cute bolus group along SVG coordinates
      bolusGroup.setAttribute('transform', `translate(${step.x}, ${step.y})`);

      // Update Right Panel Readout
      document.getElementById('sim-step-badge').textContent = step.badge;
      document.getElementById('sim-step-title').textContent = step.title;
      document.getElementById('sim-step-zh-title').textContent = step.zhTitle;
      document.getElementById('sim-step-desc-en').textContent = step.descEn;
      document.getElementById('sim-step-desc-zh').textContent = step.descZh;
      document.getElementById('sim-step-counter').textContent = `${idx + 1} / 5`;

      statusPill.textContent = `✨ Digesting ${foodObj.emoji} • Step ${idx + 1}/5`;

      // Update 5 progress dots
      for (let i = 0; i < 5; i++) {
        const dot = document.getElementById(`sim-dot-${i}`);
        if (i <= idx) {
          dot.classList.add('bg-yellow-300', 'scale-105', 'shadow-[2px_2px_0px_#18181b]');
          dot.classList.remove('bg-white');
        } else {
          dot.classList.remove('bg-yellow-300', 'scale-105', 'shadow-[2px_2px_0px_#18181b]');
          dot.classList.add('bg-white');
        }
      }

      // Trigger poop finale right after Step 5 settles
      if (idx === 4) {
        if (simInterval) clearInterval(simInterval);
        poopTimeout = setTimeout(() => {
          triggerPoopFinale();
        }, 1250);
      }
    }

    function jumpToStep(idx) {
      if (!activeFoodType) {
        startFoodRoadAnimation('carb');
        return;
      }
      if (simInterval) clearInterval(simInterval);
      if (poopTimeout) clearTimeout(poopTimeout);
      hidePoopFinale();
      currentStepIdx = idx;
      bolusGroup.style.opacity = '1';
      renderSimulationStep(idx);
    }

    function triggerPoopFinale() {
      // Hide food bolus as it exits
      bolusGroup.style.opacity = '0';

      const overlay = document.getElementById('poop-finale-overlay');
      const actor = document.getElementById('poop-emoji-actor');

      overlay.classList.remove('hidden');
      actor.classList.remove('poop-finale-active');
      void actor.offsetWidth; // Force reflow so animation replays cleanly
      actor.classList.add('poop-finale-active');

      statusPill.textContent = "🎉 Mission Complete! 消化完成！Try another food!";

      setTimeout(() => {
        hidePoopFinale();
      }, 2200);
    }

    function hidePoopFinale() {
      const overlay = document.getElementById('poop-finale-overlay');
      const actor = document.getElementById('poop-emoji-actor');
      overlay.classList.add('hidden');
      actor.classList.remove('poop-finale-active');
    }

    function resetSimulator() {
      if (simInterval) clearInterval(simInterval);
      if (poopTimeout) clearTimeout(poopTimeout);
      hidePoopFinale();
      activeFoodType = null;
      currentStepIdx = -1;

      bolusGroup.style.opacity = '0';
      bolusGroup.setAttribute('transform', 'translate(150, 58)');

      document.querySelectorAll('.food-card-btn').forEach(btn => btn.classList.remove('selected-food'));
      document.getElementById('sim-step-badge').textContent = "Ready 準備出發";
      document.getElementById('sim-food-tag').textContent = "Select a food item ←";
      document.getElementById('sim-step-title').textContent = "Watch Food Travel Through Your Body!";
      document.getElementById('sim-step-zh-title').textContent = "看看食物如何在體內消化與吸收！";
      document.getElementById('sim-step-desc-en').textContent = "Choose Bread 🍞, Steak 🥩, or Avocado 🥑 on the left to watch enzymes break down nutrients step-by-step—all the way to the finale!";
      document.getElementById('sim-step-desc-zh').textContent = "請在左側選擇麵包 🍞、牛排 🥩或牛油果 🥑，觀察消化酵素如何一步步分解營養，直到最後排出體外！";
      document.getElementById('sim-step-counter').textContent = "0 / 5";
      statusPill.textContent = "⬇️ Drop food into Mouth or Tap a Card!";

      for (let i = 0; i < 5; i++) {
        const dot = document.getElementById(`sim-dot-${i}`);
        dot.classList.remove('bg-yellow-300', 'scale-105', 'shadow-[2px_2px_0px_#18181b]');
        dot.classList.add('bg-white');
      }
    }     

    const diseasesCatalog = {
  "gastric-ulcer": {
    badge: "Disease 01 • Stomach",
    title: "Gastric Ulcer 胃潰瘍",
    drugSubtitle: "Drug to help: Omeprazole",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Gastric Ulcer and Omeprazole",
    affectEn:
      "When the protective mucus barrier of the stomach lining is damaged (for example by H. pylori infection or NSAIDs), hydrochloric acid and pepsin erode the mucosal tissue, forming an open sore. This impairs normal stomach protection, causes epigastric pain, and can disrupt food breakdown and comfort.",
    affectZh:
      "當胃黏膜的保護屏障受損（例如受幽門螺旋桿菌感染或服用非類固醇消炎止痛藥影響），胃酸與胃蛋白酶便會侵蝕胃壁組織形成潰瘍。這會削弱胃部的正常防禦功能，引致上腹疼痛並影響消化舒適度。",
    restoreEn:
      "Omeprazole is a proton pump inhibitor (PPI) that blocks the H+/K+-ATPase proton pump in gastric parietal cells, strongly reducing stomach acid secretion. Lowering acid levels gives the damaged stomach lining time to heal and restore its normal protective function.",
    restoreZh:
      "Omeprazole 屬於質子泵抑制劑（PPI），能抑制胃壁細胞上的質子泵（H+/K+-ATPase），大幅減少胃酸分泌。降低胃酸刺激後，受損的胃黏膜得以修復，幫助恢復正常消化與保護功能。",
    usage: [
      "餐前 30–60 分鐘服用（空肚） / Take 30–60 minutes before a meal (on an empty stomach)",
      "整粒吞服，不可咬碎、壓碎或磨粉 / Swallow whole; do not chew, crush, or grind"
    ]
  },
  "ulcerative-colitis": {
    badge: "Disease 02 • Large Intestine",
    title: "Ulcerative Colitis 潰瘍性結腸炎",
    drugSubtitle: "Drug: Mesalazine",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Ulcerative Colitis and Mesalazine",
    affectEn:
      "Chronic inflammation and superficial ulcers develop along the inner lining of the large intestine (colon and rectum). Inflamed mucosa cannot absorb water and electrolytes efficiently and has altered motility, leading to diarrhea, urgency, abdominal discomfort, and blood or mucus in stool.",
    affectZh:
      "大腸（結腸及直腸）內壁出現慢性發炎與潰瘍。發炎的腸道黏膜無法有效吸收水分與電解質，腸道蠕動亦會受影響，導致腹瀉、便急、腹痛及大便帶血或黏液等情況。",
    restoreEn:
      "Mesalazine (5-aminosalicylic acid) acts locally on the intestinal mucosa to reduce pro-inflammatory mediators and calm tissue inflammation. Reducing mucosal inflammation helps the large intestine recover normal water absorption and bowel function.",
    restoreZh:
      "Mesalazine（5-氨基水楊酸）主要在腸道局部發揮抗炎作用，減少促發炎物質產生並舒緩黏膜發炎。當腸道發炎受控，大腸便可逐步恢復正常的水分吸收與排便功能。",
    usage: [
      "每日 1 至 3 次 / Take 1 to 3 times daily",
      "整粒吞服，不可咬碎、壓碎或磨粉 / Swallow whole; do not chew, crush, or grind"
    ]
  }
};

function initDiseaseDetailPage() {
  const titleEl = document.getElementById("detail-title");
  if (!titleEl) return;

  const params = new URLSearchParams(window.location.search);
  const key = params.get("disease") || "gastric-ulcer";
  const item = diseasesCatalog[key] || diseasesCatalog["gastric-ulcer"];

  document.title = `Digest Lab | ${item.title}`;
  document.getElementById("detail-img").src = item.image;
  document.getElementById("detail-img").alt = item.imageAlt;
  document.getElementById("detail-badge").textContent = item.badge;
  titleEl.textContent = item.title;
  document.getElementById("detail-drug-subtitle").textContent = item.drugSubtitle;
  document.getElementById("detail-affect-en").textContent = item.affectEn;
  document.getElementById("detail-affect-zh").textContent = item.affectZh;
  document.getElementById("detail-restore-en").textContent = item.restoreEn;
  document.getElementById("detail-restore-zh").textContent = item.restoreZh;

  const usageList = document.getElementById("detail-usage-list");
  usageList.innerHTML = "";
  item.usage.forEach((point) => {
    const li = document.createElement("li");
    li.textContent = point;
    usageList.appendChild(li);
  });
}

document.addEventListener("DOMContentLoaded", initDiseaseDetailPage);

/* Add to main.css for instant tap response on iPad & Phone */
button, a, .food-card-btn, .organ-bubble, .disease-photo-card {
  touch-action: manipulation;
}