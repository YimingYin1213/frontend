import GameEnvBackground from './GameEnginev1.1/essentials/GameEnvBackground.js';
import Player from './GameEnginev1.1/essentials/Player.js';
import Npc from './GameEnginev1.1/essentials/Npc.js';
import Barrier from './GameEnginev1.1/essentials/Barrier.js';

class GameLevelBuilder {
  static displayName = 'Welcome Meadow';

  constructor(gameEnv) {
    this.gameEnv = gameEnv;
    this.gameControl = gameEnv.gameControl;
    this.questComplete = false;
    this.metKirby = false;
    this.boardPromptShown = false;
    this.activeOverlay = null;
    this.activeDialogue = null;
    const path = gameEnv.path;
    const level = this;

    const backgroundData = {
      name: 'Welcome Meadow',
      src: `${path}/images/sph/path%20to%20recovery/welcome%20meadow.png`,
      pixels: { width: 1536, height: 1024 }
    };

    const playerData = {
      id: 'Chill Guy',
      src: `${path}/images/gamify/chillguy.png`,
      SCALE_FACTOR: 10,
      STEP_FACTOR: 850,
      ANIMATION_RATE: 8,
      INIT_POSITION: { x: 0.55, y: 0.86 },
      pixels: { width: 384, height: 512 },
      orientation: { rows: 4, columns: 3 },
      down: { row: 0, start: 0, columns: 3 },
      right: { row: 1, start: 0, columns: 3 },
      left: { row: 2, start: 0, columns: 3 },
      up: { row: 3, start: 0, columns: 3 },
      downRight: { row: 1, start: 0, columns: 3, rotate: Math.PI / 16 },
      downLeft: { row: 2, start: 0, columns: 3, rotate: -Math.PI / 16 },
      upRight: { row: 1, start: 0, columns: 3, rotate: -Math.PI / 16 },
      upLeft: { row: 2, start: 0, columns: 3, rotate: Math.PI / 16 },
      hitbox: { widthPercentage: 0.25, heightPercentage: 0.25 },
      keypress: { up: 87, left: 65, down: 83, right: 68 },
      touchOptions: { interactLabel: 'E', position: 'left' },
      zIndex: 12
    };

    const kirbyData = {
      id: 'Kirby',
      greeting: 'Welcome to Welcome Meadow!',
      src: `${path}/images/gamebuilder/sprites/kirby.png`,
      SCALE_FACTOR: 8,
      ANIMATION_RATE: 10,
      INIT_POSITION: { x: 0.29, y: 0.17 },
      pixels: { width: 569, height: 36 },
      orientation: { rows: 1, columns: 13 },
      down: { row: 0, start: 0, columns: 13 },
      hitbox: { widthPercentage: 0.1, heightPercentage: 0.1 },
      zIndex: 13,
      interact: function () {
        level.talkToKirby(this);
      }
    };

    const questBoardData = {
      id: 'meadow-questboard',
      greeting: 'Questboard',
      visible: false,
      SCALE_FACTOR: 25,
      INIT_POSITION: { x: 0.73, y: 0.27 },
      pixels: { width: 16, height: 16 },
      hitbox: { widthPercentage: 0, heightPercentage: 0 },
      interact: function () {
        level.openQuestTracker(this);
      }
    };

    const waterBarrier = (id, x, y, width, height) => ({
      id,
      x,
      y,
      width,
      height,
      visible: false,
      hitbox: { widthPercentage: 0, heightPercentage: 0 }
    });

    this.classes = [
      { class: GameEnvBackground, data: backgroundData },
      { class: Barrier, data: waterBarrier('upper-pond-water', 0.02, 0.38, 0.17, 0.1) },
      { class: Barrier, data: waterBarrier('west-stream-water', 0.01, 0.51, 0.12, 0.12) },
      { class: Barrier, data: waterBarrier('south-stream-water', 0.02, 0.91, 0.26, 0.08) },
      { class: Player, data: playerData },
      { class: Npc, data: kirbyData },
      { class: Npc, data: questBoardData }
    ];
  }

  initialize() {
    const objects = this.gameEnv.gameObjects;
    this.player = objects.find((object) => object.spriteData?.id === 'Chill Guy');
    this.kirby = objects.find((object) => object.spriteData?.id === 'Kirby');
    this.questBoard = objects.find((object) => object.spriteData?.id === 'meadow-questboard');

    [this.kirby, this.questBoard].forEach((npc) => {
      if (!npc?.dialogueSystem) return;
      npc.dialogueSystem.gameControl = null;
      npc.dialogueSystem.enableVoice = false;
      npc.dialogueSystem.enableTypewriter = false;
    });

    if (this.kirby) {
      const resizeKirby = this.kirby.resize.bind(this.kirby);
      this.kirby.resize = () => {
        resizeKirby();
        const { pixels, orientation } = this.kirby.spriteData;
        const frameWidth = pixels.width / orientation.columns;
        const frameHeight = pixels.height / orientation.rows;
        this.kirby.width = this.kirby.height * (frameWidth / frameHeight);
        this.kirby.position.x = Math.min(
          this.kirby.position.x,
          Math.max(0, this.gameEnv.innerWidth - this.kirby.width)
        );
      };
      this.kirby.resize();
    }
  }

  createOverlay(title) {
    if (this.activeOverlay) return null;

    const container = this.gameEnv.container;
    if (getComputedStyle(container).position === 'static') {
      container.style.position = 'relative';
    }

    const wasPaused = Boolean(this.gameControl?.isPaused);
    if (this.gameControl && !wasPaused) this.gameControl.pause();

    const overlay = document.createElement('div');
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', title);
    overlay.tabIndex = -1;
    Object.assign(overlay.style, {
      position: 'absolute',
      inset: '0',
      zIndex: '10000',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      boxSizing: 'border-box',
      background: 'rgba(20, 15, 28, .68)',
      fontFamily: 'Inter, Arial, sans-serif'
    });
    container.appendChild(overlay);

    let closed = false;
    const activeOverlay = {
      element: overlay,
      close: null,
      cleanup: () => {}
    };
    const close = (resumeGame = true) => {
      if (closed) return;
      closed = true;
      activeOverlay.cleanup();
      overlay.remove();
      if (this.activeOverlay === activeOverlay) this.activeOverlay = null;
      if (resumeGame && !wasPaused && this.gameControl?.isPaused) {
        this.gameControl.resume();
      }
    };
    activeOverlay.close = close;
    this.activeOverlay = activeOverlay;
    return { overlay, close };
  }

  showDialogue(owner, lines, speaker, onClose) {
    const dialogueSystem = owner?.dialogueSystem;
    if (!dialogueSystem || !Array.isArray(lines) || lines.length === 0) {
      console.error(`Cannot show ${speaker} dialogue: NPC dialogue system or lines are missing.`);
      return;
    }
    if (this.activeDialogue || this.activeOverlay || dialogueSystem.isDialogueOpen()) return;

    const wasPaused = Boolean(this.gameControl?.isPaused);
    if (this.gameControl && !wasPaused) this.gameControl.pause();
    dialogueSystem.gameControl = null;
    dialogueSystem.enableVoice = false;
    dialogueSystem.enableTypewriter = false;
    dialogueSystem.didPauseGame = false;

    const avatar = owner.spriteData?.src ? owner : this.player;
    const box = dialogueSystem.showDialogue(
      lines[0],
      speaker,
      avatar?.spriteData?.src || null,
      avatar?.spriteData || null
    );
    if (!box || !dialogueSystem.dialogueText || !dialogueSystem.closeBtn) {
      console.error(`Cannot show ${speaker} dialogue: OCS chatbox elements are unavailable.`);
      dialogueSystem.closeDialogue();
      if (!wasPaused && this.gameControl?.isPaused) this.gameControl.resume();
      return;
    }

    let lineIndex = 0;
    let closed = false;
    let activeDialogue;
    const setCurrentLine = () => {
      dialogueSystem.dialogueText.textContent = lines[lineIndex];
      dialogueSystem.closeBtn.textContent = lineIndex === lines.length - 1
        ? 'Close'
        : 'Continue';
    };
    const cleanup = () => {
      box.removeEventListener('click', onBoxClick);
      window.removeEventListener('keydown', onKeyDown, true);
      if (this.activeDialogue === activeDialogue) this.activeDialogue = null;
    };
    const close = (resumeGame = true) => {
      if (closed) return;
      closed = true;
      cleanup();
      if (!resumeGame) dialogueSystem.didPauseGame = false;
      dialogueSystem.closeDialogue();
      if (resumeGame && !wasPaused && this.gameControl?.isPaused) {
        this.gameControl.resume();
      }
      if (resumeGame) onClose?.();
    };
    const advance = (event) => {
      event?.preventDefault();
      event?.stopPropagation();
      if (lineIndex < lines.length - 1) {
        lineIndex += 1;
        setCurrentLine();
        return;
      }
      close();
    };
    const onBoxClick = (event) => {
      if (event.target instanceof Element && event.target.closest('button')) return;
      advance(event);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        close();
        return;
      }
      if (['Enter', ' '].includes(event.key)) {
        event.preventDefault();
        event.stopImmediatePropagation();
        advance(event);
        return;
      }
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd', 'e', 'u']
        .includes(event.key.toLowerCase())) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    };

    activeDialogue = { close, cleanup };
    this.activeDialogue = activeDialogue;
    box.style.cursor = 'pointer';
    box.setAttribute('aria-live', 'polite');
    dialogueSystem.closeBtn.onclick = advance;
    box.addEventListener('click', onBoxClick);
    window.addEventListener('keydown', onKeyDown, true);
    setCurrentLine();
  }

  talkToKirby(kirby) {
    if (this.questComplete) {
      this.metKirby = true;
      this.showDialogue(kirby, [
        'You completed the Welcome Meadow quest!',
        'The game is still developing. Please wait for more parts!'
      ], 'Kirby', () => {
        kirby.isInteracting = false;
      });
      return;
    }

    const lines = this.metKirby
      ? [
          'Keep exploring at your own pace.',
          'Visit the questboard across the meadow and open it to finish your first quest.'
        ]
      : [
          'Hi there! Welcome to Welcome Meadow!',
          "I'm Kirby. The direction sign near me can help you find your way.",
          'Walk around and explore the paths. When you are ready, visit the questboard to track your first quest.'
        ];
    this.metKirby = true;
    this.showDialogue(kirby, lines, 'Kirby', () => {
      kirby.isInteracting = false;
    });
  }

  openQuestTracker(questBoard) {
    const overlayState = this.createOverlay('Quest Tracker');
    if (!overlayState) return;
    const { overlay, close } = overlayState;
    const wasComplete = this.questComplete;
    this.questComplete = true;

    const panel = document.createElement('section');
    panel.setAttribute('aria-label', 'Quest Tracker');
    Object.assign(panel.style, {
      position: 'relative',
      width: 'min(560px, 100%)',
      padding: '28px',
      border: '2px solid #d8c6f2',
      borderRadius: '18px',
      background: '#fff',
      color: '#302543',
      boxShadow: '0 16px 48px rgba(0, 0, 0, .35)',
      boxSizing: 'border-box'
    });

    const closeButton = document.createElement('button');
    closeButton.type = 'button';
    closeButton.textContent = '×';
    closeButton.setAttribute('aria-label', 'Close quest tracker');
    Object.assign(closeButton.style, {
      position: 'absolute',
      top: '8px',
      right: '12px',
      width: '52px',
      height: '52px',
      border: '0',
      borderRadius: '12px',
      background: 'transparent',
      color: '#302543',
      cursor: 'pointer',
      fontSize: '44px',
      fontWeight: '700',
      lineHeight: '1'
    });

    const heading = document.createElement('h2');
    heading.textContent = 'Quest Tracker';
    Object.assign(heading.style, {
      margin: '0 64px 20px 0',
      fontSize: '26px'
    });

    const quest = document.createElement('div');
    Object.assign(quest.style, {
      padding: '18px',
      border: '1px solid #d8cce4',
      borderRadius: '12px',
      background: '#f7f2fc'
    });
    const questTitle = document.createElement('h3');
    questTitle.textContent = 'Explore Welcome Meadow';
    Object.assign(questTitle.style, { margin: '0 0 8px', fontSize: '19px' });
    const objective = document.createElement('p');
    objective.textContent = 'Find and open the questboard to complete your first quest.';
    Object.assign(objective.style, { margin: '0 0 12px', lineHeight: '1.5' });
    const status = document.createElement('p');
    status.textContent = 'Complete · 1 of 1';
    Object.assign(status.style, {
      margin: '0',
      color: '#376b42',
      fontWeight: '700'
    });
    quest.append(questTitle, objective, status);
    panel.append(closeButton, heading, quest);
    overlay.appendChild(panel);

    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      finish();
    };
    const finish = () => {
      close();
      if (!wasComplete) {
        this.showDialogue(questBoard, [
          'Quest complete! You found the Welcome Meadow questboard.',
          'Head back and talk to Kirby to see what comes next.'
        ], 'Chill Guy', () => {
          questBoard.isInteracting = false;
        });
      } else {
        questBoard.isInteracting = false;
      }
    };

    const onCloseClick = (event) => {
      event.stopPropagation();
      finish();
    };
    closeButton.addEventListener('click', onCloseClick);
    this.activeOverlay.cleanup = () => {
      closeButton.removeEventListener('click', onCloseClick);
      document.removeEventListener('keydown', onKeyDown);
    };
    document.addEventListener('keydown', onKeyDown);
    overlay.focus();
  }

  update() {
    if (
      !this.boardPromptShown
      && this.player?.state.collisionEvents.includes(this.questBoard?.spriteData?.id)
    ) {
      this.boardPromptShown = true;
      this.showDialogue(this.questBoard, [
        'oh, a questboard, seems like you can track quests here.'
      ], 'Chill Guy');
    }
  }

  destroy() {
    this.activeDialogue?.close(false);
    this.activeOverlay?.close(false);
  }
}

export default GameLevelBuilder;
