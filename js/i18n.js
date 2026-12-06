/*
 * ON RED · INTERNATIONALIZATION
 * Português (Brasil) e English.
 * Traduz DOM, mensagens dinâmicas e textos renderizados no Canvas.
 * Não altera regras, estados ou balanceamento da gameplay.
 */
(() => {
    "use strict";

    const STORAGE_KEY = "onRedLanguage";
    const translations = {
        "ARCADE SURVIVAL · TESTE SEUS LIMITES": "ARCADE SURVIVAL · TEST YOUR LIMITS",
        "MODO CLÁSSICO": "CLASSIC MODE",
        "INICIAR JOGO": "START GAME",
        "FASES": "PHASES",
        "CUTSCENES · TESTE": "CUTSCENES · TEST",
        "FINAL · TESTE": "ENDING · TEST",
        "RECORDES": "RECORDS",
        "INSTRUÇÕES E CONTROLES": "INSTRUCTIONS & CONTROLS",
        "CONFIGURAÇÕES": "SETTINGS",
        "SEU RECORDE": "YOUR BEST",
        "PROGRESSÃO": "PROGRESSION",
        "SELECIONE UMA FASE": "SELECT A PHASE",
        "FASE 01": "PHASE 01",
        "FASE 02": "PHASE 02",
        "FASE 03": "PHASE 03",
        "ON RED · SOBRECARGA": "ON RED · OVERLOAD",
        "Sobreviva, domine os sistemas e enfrente o Boss.": "Survive, master the systems, and face the Boss.",
        "Carregue energia, sobreviva às serras e enfrente a Serra Gigante.": "Charge your energy, survive the saws, and face the Giant Saw.",
        "Sobreviva à última ameaça e enfrente o Boss final.": "Survive the final threat and face the Final Boss.",
        "DISPONÍVEL": "AVAILABLE",
        "JOGAR FASE ÚNICA": "PLAY SINGLE PHASE",
        "JOGAR FASE 1": "PLAY PHASE 1",
        "EM DESENVOLVIMENTO": "IN DEVELOPMENT",
        "Novos perigos e mecânicas estão sendo preparados.": "New dangers and mechanics are in the works.",
        "ATUALIZAÇÕES EM BREVE": "COMING SOON",
        "As fases futuras serão liberadas por atualização.": "Future phases will be released in updates.",
        "VOLTAR": "BACK",
        "Voltar ao menu anterior": "Back to previous menu",
        "FERRAMENTA TEMPORÁRIA": "TEMPORARY TOOL",
        "GALERIA DE CUTSCENES": "CUTSCENE GALLERY",
        "TRANSIÇÃO 01": "TRANSITION 01",
        "TRANSIÇÃO 02": "TRANSITION 02",
        "FINAL · FASE 03": "ENDING · PHASE 03",
        "SOBRECARGA": "OVERLOAD",
        "SUCÇÃO": "SUCTION",
        "A QUEDA DO BOSS": "THE BOSS FALLS",
        "Assista à transformação da Fase 1 para a Fase 2.": "Watch the transformation from Phase 1 to Phase 2.",
        "Assista à transição da Fase 2 para a Fase 3.": "Watch the transition from Phase 2 to Phase 3.",
        "Assista à cutscene final da campanha.": "Watch the campaign's final cutscene.",
        "ASSISTIR CUTSCENE": "WATCH CUTSCENE",
        "ASSISTIR CUTSCENE FINAL": "WATCH FINAL CUTSCENE",
        "Prévia de desenvolvimento. Não altera progresso, pontuação ou recordes. Será removida antes do lançamento.": "Development preview. It does not affect progress, score, or records. It will be removed before release.",
        "ENCERRAMENTO": "ENDING",
        "TELA FINAL": "FINAL SCREEN",
        "OBRIGADO POR APOIAR!": "THANK YOU FOR YOUR SUPPORT!",
        "Teste a animação de encerramento e os botões da tela final, sem iniciar nenhuma cutscene.": "Test the ending animation and final screen buttons without starting a cutscene.",
        "TESTAR TELA FINAL": "TEST FINAL SCREEN",
        "DESEMPENHO": "PERFORMANCE",
        "MELHOR PONTUAÇÃO": "HIGH SCORE",
        "Recorde pessoal salvo neste dispositivo": "Personal best saved on this device",
        "RANKING MUNDIAL": "GLOBAL LEADERBOARD",
        "EM BREVE": "COMING SOON",
        "O placar online será adicionado em uma atualização futura.": "Online leaderboards will be added in a future update.",
        "APRENDA A JOGAR": "HOW TO PLAY",
        "CONTROLES": "CONTROLS",
        "COMPUTADOR": "DESKTOP",
        "Movimentar o jogador": "Move the player",
        "Movimentar (alternativa)": "Move (alternative)",
        "Para interagir com mecânicas do jogo.": "Use to interact with game mechanics.",
        "Pausar / continuar": "Pause / resume",
        "CELULAR": "MOBILE",
        "Use o joystick virtual para movimentar.": "Use the virtual joystick to move.",
        "Toque no botão Ready para interagir com mecânicas do jogo.": "Tap the Ready button to interact with game mechanics.",
        "Use o botão no canto superior para pausar.": "Use the button in the top corner to pause.",
        "Dica: sobreviva, evite os obstáculos e use o Perfect Timing no momento certo.": "Tip: survive, avoid obstacles, and use Perfect Timing at the right moment.",
        "PREFERÊNCIAS": "PREFERENCES",
        "IDIOMA": "LANGUAGE",
        "Escolha o idioma do jogo.": "Choose the game language.",
        "VOLUME GERAL": "MASTER VOLUME",
        "Preferência salva neste dispositivo.": "Preference saved on this device.",
        "MUDO": "MUTE",
        "MÁXIMO": "MAX",
        "POSIÇÃO DO ANALÓGICO": "JOYSTICK POSITION",
        "Escolha o lado do controle na tela.": "Choose which side of the screen the joystick appears on.",
        "ESQUERDO": "LEFT",
        "DIREITO": "RIGHT",
        "O controle já salva seu nível de volume. Os efeitos sonoros do jogo ainda serão integrados.": "Your volume setting is saved on this device. Game sound effects are still being integrated.",
        "PARTIDA PAUSADA": "GAME PAUSED",
        "CONTINUAR": "RESUME",
        "REINICIAR": "RESTART",
        "MENU PRINCIPAL": "MAIN MENU",
        "P / ESC PARA CONTINUAR": "P / ESC TO RESUME",
        "VOLTAR AO MENU": "RETURN TO MENU",
        "SURVIVAL TERMINATED": "SURVIVAL TERMINATED",
        "YOUR RUN HAS ENDED": "YOUR RUN HAS ENDED",
        "CONTINUAÇÃO DISPONÍVEL": "REVIVE AVAILABLE",
        "Duas chances por partida. A primeira está disponível desde o início; a segunda é desbloqueada ao derrotar o Boss. Você retorna com 1 vida e 50 HP, mantendo pontos e progresso.": "Two revives per run. The first is available from the start; the second unlocks after defeating the Boss. Return with 1 life and 50 HP while keeping your score and progress.",
        "REVIVER GRATUITAMENTE": "FREE REVIVE",
        "REVIVER · 2ª CHANCE": "REVIVE · 2ND CHANCE",
        "REVIVE FREE": "FREE REVIVE",
        "CONTINUAÇÃO UTILIZADA · FIM DE JOGO": "REVIVE USED · GAME OVER",
        "AS DUAS CONTINUAÇÕES FORAM UTILIZADAS · FIM DE JOGO": "BOTH REVIVES USED · GAME OVER",
        "CONTINUAÇÃO UTILIZADA · VENÇA O BOSS PARA DESBLOQUEAR A SEGUNDA": "REVIVE USED · DEFEAT THE BOSS TO UNLOCK THE SECOND",
        "ENCERRAR PARTIDA": "END RUN",
        "MODO SOBREVIVÊNCIA INFINITA": "ENDLESS SURVIVAL MODE",
        "VOCÊ SOBREVIVEU.": "YOU SURVIVED.",
        "MAS ISSO NÃO ACABOU.": "BUT THIS IS NOT OVER.",
        "ATÉ ONDE VOCÊ CHEGA?.": "HOW FAR CAN YOU GO?",
        "Pausar partida": "Pause game",
        "Pausar (P ou Esc)": "Pause (P or Esc)",
        "NÃO FOI POSSÍVEL INICIAR A FASE. ": "COULD NOT START THE PHASE. ",
        "EVOLUÇÃO CONCLUÍDA": "EVOLUTION COMPLETE",
        "A ENERGIA AGORA É SUA.": "THE ENERGY IS YOURS NOW.",
        "Não basta escapar. É preciso sobreviver.": "Escaping is not enough. You must survive.",
        "PULAR CENA": "SKIP CUTSCENE",
        "OS MINIONS SE VOLTAM CONTRA O BOSS": "THE MINIONS TURN AGAINST THE BOSS",
        "VOCÊ ACHA QUE ACABOU?": "THINK IT'S OVER?",
        "ISSO FOI SÓ O COMEÇO.": "THIS WAS ONLY THE BEGINNING.",
        "O INIMIGO SE APROXIMA": "THE ENEMY APPROACHES",
        "CARREGUE ENERGIA. SOBREVIVA.": "CHARGE YOUR ENERGY. SURVIVE.",
        "PING PONG FANTASMA · PERIGO": "GHOST PING PONG · DANGER",
        "GRAVIDADE · SERRAS ATRAÍDAS": "GRAVITY · SAWS PULLED IN",
        "FANTASMA · SERRAS NÃO CAUSAM DANO": "GHOST · SAWS DEAL NO DAMAGE",
        "INVERSÃO · CONTROLES ALTERADOS": "INVERSION · CONTROLS REVERSED",
        "TEMPO CONGELADO": "TIME FROZEN",
        "PING PONG · BLOQUEADO PELA SERRA": "PING PONG · BLOCKED BY THE SAW",
        "IMPACTO": "IMPACT",
        "GAME OVER": "GAME OVER",
        "VIDA PERDIDA": "LIFE LOST",
        "SERRA GIGANTE · DASH COM 100% DE ENERGIA": "GIANT SAW · DASH WITH 100% ENERGY",
        "SERRA DESTRUÍDA": "SAW DESTROYED",
        "ONDA CONCLUÍDA · +1 VIDA · HP RESTAURADO · ESCUDO 3 GOLPES": "WAVE CLEARED · +1 LIFE · HP RESTORED · 3-HIT SHIELD",
        "SEGUNDO CORTE · DESVIE!": "SECOND SLASH · DODGE!",
        "RICOCHETE! A SERRA MUDOU DE DIREÇÃO": "RICOCHET! THE SAW CHANGED DIRECTION",
        "CORTE CRUZADO · SEGUNDO GOLPE!": "CROSS SLASH · SECOND HIT!",
        "CORTE CRUZADO · PREPARE-SE!": "CROSS SLASH · GET READY!",
        "BOSS PREPARANDO DASH · DESVIE!": "BOSS PREPARING DASH · DODGE!",
        "FASE 2 CONCLUÍDA": "PHASE 2 COMPLETE",
        "FASE 3 CONCLUÍDA": "PHASE 3 COMPLETE",
        "VOCÊ DERROTOU A SERRA GIGANTE.": "YOU DEFEATED THE GIANT SAW.",
        "FASE 3 DESBLOQUEADA · CONTINUE A SOBREVIVÊNCIA": "PHASE 3 UNLOCKED · KEEP SURVIVING",
        "SERRA GIGANTE": "GIANT SAW",
        "PAUSADO": "PAUSED",
        "Toque para continuar": "Tap to resume",
        "Toque para reiniciar": "Tap to restart",
        "ESC para voltar ao menu": "ESC to return to menu",
        "LIFE LOST": "LIFE LOST",
        "EXTRA LIFE": "EXTRA LIFE",
        "BLOQUEADO": "LOCKED",
        "TELETRANSPORTE": "TELEPORT",
        "RAIO · 1 VIDA": "LIGHTNING · 1 LIFE",
        "BOSS": "BOSS",
        "BOSS · VIDA DO CHEFE": "BOSS · BOSS HEALTH",
        "HP": "HP",
        "READY": "READY",
        "ENERGY": "ENERGY",
        "DASH": "DASH",
        "SCORE": "SCORE",
        "BEST": "BEST",
        "MERGES": "MERGES"
    };
    const reverse = Object.fromEntries(Object.entries(translations).map(([pt, en]) => [en, pt]));
    let language = "pt-BR";
    let observer = null;

    function readLanguage() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved === "en" || saved === "pt-BR" ? saved : "pt-BR";
        } catch (error) {
            return "pt-BR";
        }
    }

    function translateDynamic(value) {
        const patterns = [
            [/^ENERGIA (\d+)%$/, "ENERGY $1%"],
            [/^RECORDE (.+)$/, "BEST $1"],
            [/^BOSS HEXAGONAL · (.+)$/, "HEXAGONAL BOSS · $1"],
            [/^ZONA SEGURA · (.+)$/, "SAFE ZONE · $1"],
            [/^MERGE · \+(.+) HP · \+1000$/, "MERGE · +$1 HP · +1000"],
            [/^MERGE · \+(.+) HP · \+1 VIDA$/, "MERGE · +$1 HP · +1 LIFE"],
            [/^DASH 100% · IMPACTO AMPLIADO · -(.+) BOSS HP$/, "100% DASH · ENHANCED IMPACT · -$1 BOSS HP"],
            [/^DASH · -(.+) BOSS HP$/, "DASH · -$1 BOSS HP"],
            [/^PING PONG FANTASMA · -(.+) HP$/, "GHOST PING PONG · -$1 HP"],
            [/^ESCUDO · (.+)$/, "SHIELD · $1"],
            [/^Toque para (continuar|reiniciar)$/, (_, action) => action === "continuar" ? "Tap to resume" : "Tap to restart"],
            [/^5\/5 RETURN IN (.+)s$/, "5/5 RETURN IN $1s"]
        ];
        for (const [pattern, replacement] of patterns) {
            const match = value.match(pattern);
            if (match) return typeof replacement === "function" ? replacement(...match) : value.replace(pattern, replacement);
        }
        return value;
    }

    function translateValue(value) {
        const trimmed = String(value).trim();
        if (!trimmed) return value;
        let translated = trimmed;
        if (language === "en") {
            const source = reverse[trimmed] || trimmed;
            translated = translations[source] || translateDynamic(source);
        } else {
            translated = reverse[trimmed] || trimmed;
        }
        if (translated === trimmed) return value;
        const leading = String(value).match(/^\s*/)?.[0] || "";
        const trailing = String(value).match(/\s*$/)?.[0] || "";
        return leading + translated + trailing;
    }

    function translateNode(node) {
        if (node.nodeType === Node.TEXT_NODE) {
            const next = translateValue(node.nodeValue || "");
            if (next !== node.nodeValue) node.nodeValue = next;
            return;
        }
        if (node.nodeType !== Node.ELEMENT_NODE) return;
        if (node.matches("script, style, textarea, input")) return;
        for (const attribute of ["aria-label", "title", "data-text"]) {
            if (node.hasAttribute(attribute)) {
                const current = node.getAttribute(attribute);
                const next = translateValue(current);
                if (next !== current) node.setAttribute(attribute, next);
            }
        }
        for (const child of node.childNodes) translateNode(child);
    }

    function installCanvasTranslation() {
        const prototype = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
        if (!prototype || prototype.__onRedI18nInstalled) return;
        for (const method of ["fillText", "strokeText"]) {
            const original = prototype[method];
            if (typeof original !== "function") continue;
            prototype[method] = function (text, ...args) {
                return original.call(this, translateValue(String(text)), ...args);
            };
        }
        Object.defineProperty(prototype, "__onRedI18nInstalled", { value: true });
    }

    function apply(nextLanguage) {
        language = nextLanguage === "en" ? "en" : "pt-BR";
        document.documentElement.lang = language;
        document.title = "ON RED";
        translateNode(document.body);
        const selector = document.getElementById("languageSelect");
        if (selector) selector.value = language;
        try {
            localStorage.setItem(STORAGE_KEY, language);
        } catch (error) {
            console.warn("[ON RED] Could not save language preference.", error);
        }
        window.dispatchEvent(new CustomEvent("onred:language-change", { detail: { language } }));
    }

    function initialize() {
        installCanvasTranslation();
        const selector = document.getElementById("languageSelect");
        if (selector) selector.addEventListener("change", event => apply(event.target.value));
        apply(readLanguage());
        if (observer) observer.disconnect();
        observer = new MutationObserver(records => {
            for (const record of records) {
                if (record.type === "characterData") translateNode(record.target);
                else record.addedNodes.forEach(translateNode);
                if (record.type === "attributes") translateNode(record.target);
            }
        });
        observer.observe(document.body, {
            subtree: true,
            childList: true,
            characterData: true,
            attributes: true,
            attributeFilter: ["aria-label", "title", "data-text"]
        });
    }

    window.ONREDLanguage = {
        get: () => language,
        set: apply,
        translate: value => translateValue(String(value))
    };

    initialize();
})();
