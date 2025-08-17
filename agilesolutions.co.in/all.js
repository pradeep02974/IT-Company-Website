 // our histroy in comp or mission
        document.addEventListener('DOMContentLoaded', function() {
            const statItems = document.querySelectorAll('.stat-item');
            
            statItems.forEach((item, index) => {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                item.style.transition = `all 0.5s ease ${index * 0.2}s`;
                
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, 100);
            });
        });
 // team section
        document.addEventListener("DOMContentLoaded", function () {
        const teamMembers = [
          { name: "Rahul Verma", role: "Project Manager", photo: "https://randomuser.me/api/portraits/men/75.jpg" },
          { name: "Asha Nair", role: "UI/UX Designer", photo: "https://randomuser.me/api/portraits/women/65.jpg" },
          { name: "Vikram Singh", role: "Backend Developer", photo: "https://randomuser.me/api/portraits/men/45.jpg" },
          { name: "Priya Sharma", role: "Digital Marketer", photo: "https://randomuser.me/api/portraits/women/50.jpg" },
          { name: "Amit Rawat", role: "Mobile App Developer", photo: "https://randomuser.me/api/portraits/men/60.jpg" },
          { name: "Sneha Iyer", role: "Frontend Developer", photo: "https://randomuser.me/api/portraits/women/45.jpg" },
          { name: "Anil Mehta", role: "QA Engineer", photo: "https://randomuser.me/api/portraits/men/35.jpg" },
          { name: "Ritika Das", role: "Content Strategist", photo: "https://randomuser.me/api/portraits/women/35.jpg" },
          { name: "Kunal Roy", role: "DevOps Engineer", photo: "https://randomuser.me/api/portraits/men/25.jpg" },
          { name: "Meena Sethi", role: "Business Analyst", photo: "https://randomuser.me/api/portraits/women/60.jpg" },
          { name: "Deepak Joshi", role: "Cloud Architect", photo: "https://randomuser.me/api/portraits/men/28.jpg" }
        ];

        const teamGrid = document.getElementById("teamGrid");
        const dotsContainer = document.getElementById("dotsContainer");
        const cardsPerLoad = 5;
        let activeIndex = 0;

        function loadTeamCards(batchIndex) {
          teamGrid.innerHTML = "";
          activeIndex = batchIndex;

          const totalBatches = Math.ceil(teamMembers.length / cardsPerLoad);
          const validIndex = ((batchIndex % totalBatches) + totalBatches) % totalBatches;
          const start = validIndex * cardsPerLoad;

          const membersToShow = [];
          for (let i = 0; i < cardsPerLoad; i++) {
            const idx = (start + i) % teamMembers.length;
            membersToShow.push(teamMembers[idx]);
          }

          for (const member of membersToShow) {
            const card = document.createElement("div");
            card.className = "team-card";
            card.innerHTML = `
              <img src="${member.photo}" alt="${member.name}">
              <div class="overlay">
                <h3>${member.name}</h3>
                <span>${member.role}</span>
              </div>
            `;
            teamGrid.appendChild(card);
          }

          updateDots(validIndex);
        }

        function updateDots(active) {
          dotsContainer.innerHTML = "";
          const totalBatches = Math.ceil(teamMembers.length / cardsPerLoad);

          for (let i = 0; i < totalBatches; i++) {
            const dot = document.createElement("span");
            dot.className = "owl-dot" + (i === active ? " active" : "");
            dot.addEventListener("click", () => loadTeamCards(i));
            dotsContainer.appendChild(dot);
          }
        }

        loadTeamCards(0);
      });

  