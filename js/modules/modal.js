/**
 * Modal Manager
 * モーダルウィンドウの管理
 */

export class ModalManager {
  constructor() {
    this.activeModal = null;
    this.setupEventListeners();
  }

  setupEventListeners() {
    // モーダル外クリックで閉じる
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('modal-overlay')) {
        this.closeModal();
      }
    });

    // ESCキーで閉じる
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.activeModal) {
        this.closeModal();
      }
    });
  }

  showActivityModal(activity) {
    const modal = this.createModal(this.getActivityModalContent(activity));
    document.body.appendChild(modal);
    this.activeModal = modal;
    
    // フェードインアニメーション
    setTimeout(() => {
      modal.style.display = 'block';
      modal.querySelector('.modal-content').style.animation = 'modalSlideIn 0.3s ease-out';
    }, 10);
  }

  getActivityModalContent(activity) {
    const daysLeft = this.calculateDaysLeft(activity.deadline);
    const urgencyClass = this.getUrgencyClass(daysLeft);

    return `
      <div class="modal-overlay" onclick="window.beeLogApp.modalManager.closeModal()">
        <div class="modal-content">
          <div class="modal-header">
            <h2 class="modal-title">${activity.title}</h2>
            <button class="modal-close" onclick="window.beeLogApp.modalManager.closeModal()">×</button>
          </div>
          
          <div class="modal-body">
            <div class="modal-section">
              <h3>主催者</h3>
              <p>${activity.organizer}</p>
            </div>

            <div class="modal-section">
              <h3>詳細説明</h3>
              <p>${activity.description}</p>
            </div>

            <div class="modal-info-grid">
              <div class="modal-info-item">
                <span class="modal-info-label">応募締切</span>
                <span class="modal-info-value ${activity.urgent ? 'deadline-urgent' : ''}">
                  ${activity.deadline ? this.formatDate(activity.deadline) : '未定'}
                  ${daysLeft !== null ? ` (残り${daysLeft}日)` : ''}
                </span>
              </div>
              
              <div class="modal-info-item">
                <span class="modal-info-label">開催期間</span>
                <span class="modal-info-value">${activity.duration || '調整中'}</span>
              </div>
              
              <div class="modal-info-item">
                <span class="modal-info-label">対象学年</span>
                <span class="modal-info-value">${activity.grade}</span>
              </div>
              
              <div class="modal-info-item">
                <span class="modal-info-label">開催形式</span>
                <span class="modal-info-value">${activity.format}</span>
              </div>
              
              <div class="modal-info-item">
                <span class="modal-info-label">開催地域</span>
                <span class="modal-info-value">${activity.location}</span>
              </div>
              
              <div class="modal-info-item">
                <span class="modal-info-label">参加費</span>
                <span class="modal-info-value">${activity.fee}</span>
              </div>
            </div>

            ${activity.tags ? `
              <div class="modal-section">
                <h3>タグ</h3>
                <div class="modal-tags">
                  ${activity.tags.split(',').map(tag => 
                    `<span class="modal-tag">${tag.trim()}</span>`
                  ).join('')}
                </div>
              </div>
            ` : ''}
          </div>

          <div class="modal-actions">
            ${activity.link ? `
              <a href="${activity.link}" target="_blank" class="modal-btn modal-btn-primary">
                <i class="fas fa-external-link-alt"></i> 応募する
              </a>
            ` : ''}
            <button class="modal-btn modal-btn-secondary" onclick="window.beeLogApp.modalManager.closeModal()">
              閉じる
            </button>
          </div>
        </div>
      </div>
    `;
  }

  createModal(content) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = content;
    return modal;
  }

  closeModal() {
    if (this.activeModal) {
      const modalContent = this.activeModal.querySelector('.modal-content');
      modalContent.style.animation = 'modalSlideOut 0.3s ease-out';
      
      setTimeout(() => {
        this.activeModal.remove();
        this.activeModal = null;
      }, 300);
    }
  }

  calculateDaysLeft(deadline) {
    if (!deadline) return null;
    
    const deadlineDate = new Date(deadline);
    const today = new Date();
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays >= 0 ? diffDays : null;
  }

  getUrgencyClass(daysLeft) {
    if (daysLeft === null) return '';
    if (daysLeft <= 7) return 'urgent';
    if (daysLeft <= 30) return 'warning';
    return 'safe';
  }

  formatDate(dateString) {
    const date = new Date(dateString);
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
  }
}

// モーダルアニメーション用のCSSを追加
const modalStyles = `
  @keyframes modalSlideIn {
    from {
      transform: translate(-50%, -60%);
      opacity: 0;
    }
    to {
      transform: translate(-50%, -50%);
      opacity: 1;
    }
  }

  @keyframes modalSlideOut {
    from {
      transform: translate(-50%, -50%);
      opacity: 1;
    }
    to {
      transform: translate(-50%, -60%);
      opacity: 0;
    }
  }
`;

// スタイルを追加
const styleSheet = document.createElement('style');
styleSheet.textContent = modalStyles;
document.head.appendChild(styleSheet);