import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../../App';
import {
  createManualOnlyPlayerController,
  type PlayerControllerFactory,
} from '../../services/youtubePlayerAdapter';

const manualPlayerFactory: PlayerControllerFactory = (options) =>
  createManualOnlyPlayerController(options);

async function openWorkFromCatalog(
  user: ReturnType<typeof userEvent.setup>,
  workId: string,
) {
  const card = screen
    .getAllByTestId('work-card')
    .find((element) => element.getAttribute('data-work-id') === workId);
  expect(card).toBeDefined();
  await user.click(within(card!).getByTestId('work-card-open-btn'));
  expect(screen.getByTestId('player-view')).toBeInTheDocument();
}

describe('WP4: Négy pilléres Zenetudományi Tudásgráf, Szakirodalom és kétirányú kereszt-navigáció', () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
  });

  it('mind a 4 pillér fül között vált, szinkronizál és kapcsolja a közérthető réteget (layman-callout)', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-knowledge-graph'));
    expect(
      await screen.findByTestId('knowledge-graph-view'),
    ).toBeInTheDocument();

    const composersTab = screen.getByTestId('pillar-tab-composers');
    const conceptsTab = screen.getByTestId('pillar-tab-concepts');
    const performersTab = screen.getByTestId('pillar-tab-performers');
    const literatureTab = screen.getByTestId('pillar-tab-literature');

    expect(composersTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getAllByTestId('composer-card')).toHaveLength(57);
    expect(screen.getByTestId('composer-detail-panel')).toBeInTheDocument();

    // Layman callout is hidden by default
    expect(screen.queryByTestId('layman-callout')).not.toBeInTheDocument();

    // Select Bartók card
    const bartokCard = screen
      .getAllByTestId('composer-card')
      .find((card) => card.getAttribute('data-composer-id') === 'bartok');
    expect(bartokCard).toBeDefined();
    await user.click(bartokCard!);
    expect(bartokCard).toHaveAttribute('data-active', 'true');
    expect(screen.getByTestId('composer-detail-panel')).toHaveTextContent(
      'Bartók Béla',
    );

    // Enable layman layer via ProfileMenu -> layman-callout appears on Composers tab
    await user.click(screen.getByTestId('profile-menu-trigger'));
    await user.click(screen.getByTestId('layman-layer-toggle'));
    await user.keyboard('{Escape}');
    expect(screen.getByTestId('layman-callout')).toHaveTextContent(
      'Közérthető megközelítés',
    );

    // Switch to Concepts tab
    await user.click(conceptsTab);
    expect(conceptsTab).toHaveAttribute('aria-selected', 'true');
    expect(composersTab).toHaveAttribute('aria-selected', 'false');
    expect(screen.getByTestId('concept-detail-panel')).toBeInTheDocument();
    expect(screen.getByTestId('layman-callout')).toBeInTheDocument();

    // Switch to Performers tab
    await user.click(performersTab);
    expect(performersTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getAllByTestId('performer-card')).toHaveLength(166);
    expect(screen.getByTestId('performer-detail-panel')).toBeInTheDocument();
    expect(screen.getByTestId('layman-callout')).toBeInTheDocument();

    // Switch to Literature tab
    await user.click(literatureTab);
    expect(literatureTab).toHaveAttribute('aria-selected', 'true');
    const litCards = screen.getAllByTestId('literature-card');
    expect(litCards).toHaveLength(157);
    expect(screen.getAllByTestId('layman-callout')).toHaveLength(157);

    // Turn off layman layer via ProfileMenu -> all layman callouts disappear
    await user.click(screen.getByTestId('profile-menu-trigger'));
    await user.click(screen.getByTestId('layman-layer-toggle'));
    await user.keyboard('{Escape}');
    expect(screen.queryByTestId('layman-callout')).not.toBeInTheDocument();
  });

  it('fogalomkártyáról (concept-card) a concept-related-works-list szakaszgombjával pontos időpontra ugrik a Hallgatóterembe', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-knowledge-graph'));
    await user.click(await screen.findByTestId('pillar-tab-concepts'));

    const doubleFugueCard = screen
      .getAllByTestId('concept-card')
      .find(
        (card) =>
          card.getAttribute('data-concept-id') ===
          'node-double-fugue-permutation',
      );
    expect(doubleFugueCard).toBeDefined();
    await user.click(doubleFugueCard!);

    expect(doubleFugueCard).toHaveAttribute('data-active', 'true');
    const detailPanel = screen.getByTestId('concept-detail-panel');
    expect(detailPanel).toHaveTextContent(
      'Kettősfúga, fugato és permutációs kontrapunkt',
    );

    const relatedWorksList = within(detailPanel).getByTestId(
      'concept-related-works-list',
    );
    expect(relatedWorksList).toHaveTextContent(
      'c-moll passacaglia és fúga, BWV 582',
    );
    expect(relatedWorksList).toHaveTextContent('VII. (A-dúr) szimfónia, op. 92');

    // Click Bach II. Thema fugatum jump button (starts at 446s -> 07:26)
    const fugaJumpBtn = within(relatedWorksList)
      .getAllByTestId('concept-section-jump-btn')
      .find((btn) => btn.getAttribute('data-section-id') === 'bwv582-fuga');
    expect(fugaJumpBtn).toBeDefined();
    await user.click(fugaJumpBtn!);

    expect(screen.getByTestId('player-view')).toBeInTheDocument();
    expect(screen.getByTestId('player-current-time')).toHaveTextContent(
      '07:26',
    );
    expect(screen.getByTestId('active-section-title')).toHaveTextContent(
      'II. Thema fugatum: Kettősfúga az ostinato témára',
    );
  });

  it('előadói portréról (performer-card) közvetlenül az adott előválasztott felvételt nyitja meg az Interpretációs laborban', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-knowledge-graph'));
    await user.click(await screen.findByTestId('pillar-tab-performers'));

    const haitinkCard = screen
      .getAllByTestId('performer-card')
      .find(
        (card) => card.getAttribute('data-performer-id') === 'bernard-haitink',
      );
    expect(haitinkCard).toBeDefined();
    await user.click(haitinkCard!);

    const detailPanel = screen.getByTestId('performer-detail-panel');
    expect(detailPanel).toHaveTextContent('Bernard Haitink');
    expect(detailPanel).toHaveTextContent(
      'Amszterdami Concertgebouw szimfonikus tradíció',
    );

    const openRecBtn = within(detailPanel)
      .getAllByTestId('performer-open-recording-btn')
      .find(
        (btn) =>
          btn.getAttribute('data-recording-id') === 'beethoven-sym7-haitink',
      )!;
    expect(openRecBtn).toBeDefined();
    await user.click(openRecBtn);

    expect(screen.getByTestId('player-view')).toBeInTheDocument();
    await user.click(screen.getByTestId('player-tab-ab'));
    const recordingOptions = screen.getAllByTestId('recording-option');
    const haitinkOption = recordingOptions.find(
      (opt) =>
        opt.getAttribute('data-recording-id') === 'beethoven-sym7-haitink',
    );
    expect(haitinkOption).toHaveAttribute('data-active', 'true');
  });

  it('megjeleníti az új EBSCO / Wikipédia Könyvtár szakirodalmi tételeket (Kovács 2013, Stauffer 2024, Repp 1990) és azok kereszt-linkjeit', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-knowledge-graph'));
    await user.click(await screen.findByTestId('pillar-tab-literature'));

    const litCards = screen.getAllByTestId('literature-card');
    expect(litCards).toHaveLength(157);

    expect(
      litCards.find(
        (card) => card.getAttribute('data-citation-id') === 'mcadams-2022',
      ),
    ).toBeDefined();
    expect(
      litCards.find(
        (card) => card.getAttribute('data-citation-id') === 'weir-2013',
      ),
    ).toBeDefined();
    expect(
      litCards.find(
        (card) => card.getAttribute('data-citation-id') === 'jarvinen-2013',
      ),
    ).toBeDefined();

    expect(
      litCards.find(
        (card) => card.getAttribute('data-citation-id') === 'solymosi-tari-2015',
      ),
    ).toBeDefined();
    expect(
      litCards.find(
        (card) => card.getAttribute('data-citation-id') === 'smith-2016',
      ),
    ).toBeDefined();
    expect(
      litCards.find(
        (card) => card.getAttribute('data-citation-id') === 'van-boer-2017',
      ),
    ).toBeDefined();
    expect(
      litCards.find(
        (card) => card.getAttribute('data-citation-id') === 'hodgson-2020',
      ),
    ).toBeDefined();
    expect(
      litCards.find(
        (card) => card.getAttribute('data-citation-id') === 'friedman-2025',
      ),
    ).toBeDefined();
    expect(
      litCards.find(
        (card) => card.getAttribute('data-citation-id') === 'proksch-2009',
      ),
    ).toBeDefined();

    expect(
      litCards.find(
        (card) => card.getAttribute('data-citation-id') === 'hamburger-1986',
      ),
    ).toBeDefined();
    expect(
      litCards.find(
        (card) => card.getAttribute('data-citation-id') === 'walker-1989',
      ),
    ).toBeDefined();
    expect(
      litCards.find(
        (card) => card.getAttribute('data-citation-id') === 'frisch-2003',
      ),
    ).toBeDefined();
    expect(
      litCards.find(
        (card) => card.getAttribute('data-citation-id') === 'adorno-1960',
      ),
    ).toBeDefined();

    const merrickCard = litCards.find(
      (card) => card.getAttribute('data-citation-id') === 'merrick-2011',
    );
    const logesCard = litCards.find(
      (card) => card.getAttribute('data-citation-id') === 'loges-2012',
    );
    const zychowiczCard = litCards.find(
      (card) => card.getAttribute('data-citation-id') === 'zychowicz-2011',
    );

    expect(merrickCard).toBeDefined();
    expect(logesCard).toBeDefined();
    expect(zychowiczCard).toBeDefined();

    expect(
      within(merrickCard!).getByTestId('literature-citation'),
    ).toHaveTextContent('Paul Merrick (2011)');
    expect(
      within(logesCard!).getByTestId('literature-citation'),
    ).toHaveTextContent('Natasha Loges (2012)');
    expect(
      within(zychowiczCard!).getByTestId('literature-citation'),
    ).toHaveTextContent('James L. Zychowicz (2011)');

    const kovacsCard = litCards.find(
      (card) => card.getAttribute('data-citation-id') === 'kovacs-2013',
    );
    const staufferCard = litCards.find(
      (card) => card.getAttribute('data-citation-id') === 'stauffer-2024',
    );
    const reppCard = litCards.find(
      (card) => card.getAttribute('data-citation-id') === 'repp-1990',
    );

    expect(kovacsCard).toBeDefined();
    expect(staufferCard).toBeDefined();
    expect(reppCard).toBeDefined();

    expect(
      within(kovacsCard!).getByTestId('literature-citation'),
    ).toHaveTextContent('Kovács Sándor (2013)');
    expect(
      within(kovacsCard!).getByTestId('literature-abstract'),
    ).toHaveTextContent('celesta');

    expect(
      within(staufferCard!).getByTestId('literature-citation'),
    ).toHaveTextContent('George B. Stauffer (2024)');
    expect(
      within(staufferCard!).getByTestId('literature-abstract'),
    ).toHaveTextContent('Peter Williams (2003)');

    expect(
      within(reppCard!).getByTestId('literature-citation'),
    ).toHaveTextContent('Bruno H. Repp (1990)');
    expect(
      within(reppCard!).getByTestId('literature-abstract'),
    ).toHaveTextContent('erő, egyéniség, mélység, tempó');

    // Click related concept link on Kovács 2013 -> jumps to Concepts pillar on node-arch-form-bartok
    const kovacsLinks = within(kovacsCard!).getByTestId(
      'literature-related-links',
    );
    const archConceptLink = within(kovacsLinks)
      .getAllByTestId('literature-concept-link')
      .find(
        (btn) => btn.getAttribute('data-concept-id') === 'node-arch-form-bartok',
      );
    expect(archConceptLink).toBeDefined();
    await user.click(archConceptLink!);

    expect(screen.getByTestId('pillar-tab-concepts')).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByTestId('concept-detail-panel')).toHaveTextContent(
      'Tükörszimmetrikus hídforma és arányszerkesztés',
    );

    // Jump back to Literature via concept literature chip -> Kovács 2013 is highlighted
    const backToKovacsBtn = screen
      .getAllByTestId('concept-literature-link')
      .find((btn) => btn.getAttribute('data-citation-id') === 'kovacs-2013');
    expect(backToKovacsBtn).toBeDefined();
    await user.click(backToKovacsBtn!);

    const highlightedKovacs = screen
      .getAllByTestId('literature-card')
      .find((card) => card.getAttribute('data-citation-id') === 'kovacs-2013');
    expect(highlightedKovacs).toHaveAttribute('data-active', 'true');

    // Click related work link on Kovács 2013 -> opens Bartók Sz. 106 in PlayerView with Lendvai vs. Kovács debate
    const bartokWorkLink = within(
      within(highlightedKovacs!).getByTestId('literature-related-links'),
    ).getByTestId('literature-work-link');
    await user.click(bartokWorkLink);

    expect(screen.getByTestId('player-view')).toBeInTheDocument();
    expect(screen.getByTestId('active-section-academic-text')).toHaveTextContent(
      'Lendvai 1955 vs. Kovács 2013',
    );
  });

  it('a Hallgatóteremből (ActiveSectionCard és InterpretationLab) kétirányúan nyitja a fogalmakat, szakirodalmat és előadói portrét', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await openWorkFromCatalog(user, 'bartok-sz106');

    // 1. Click performer portrait button in InterpretationLab (Tab 2: Másik előadó A/B)
    await user.click(screen.getByTestId('player-tab-ab'));
    const petrenkoPortraitBtn = screen
      .getAllByTestId('recording-performer-portrait-btn')
      .find(
        (btn) => btn.getAttribute('data-performer-id') === 'vasily-petrenko',
      );
    expect(petrenkoPortraitBtn).toBeDefined();
    await user.click(petrenkoPortraitBtn!);

    expect(screen.getByTestId('knowledge-graph-view')).toBeInTheDocument();
    expect(screen.getByTestId('pillar-tab-performers')).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByTestId('performer-detail-panel')).toHaveTextContent(
      'Vasily Petrenko',
    );

    // Return to PlayerView
    await user.click(screen.getByTestId('nav-player'));
    expect(screen.getByTestId('player-view')).toBeInTheDocument();

    // 2. Click a concept chip in ActiveSectionCard
    const conceptChip = screen
      .getAllByTestId('active-section-concept-chip')
      .find(
        (chip) =>
          chip.getAttribute('data-concept-id') ===
          'node-axis-system-chromatic-diatonic',
      );
    expect(conceptChip).toBeDefined();
    await user.click(conceptChip!);

    expect(screen.getByTestId('pillar-tab-concepts')).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByTestId('concept-detail-panel')).toHaveTextContent(
      'Tengelyrendszer, kromatikus sűrítés és diatonikus kitágulás',
    );

    // Return to PlayerView
    await user.click(screen.getByTestId('nav-player'));

    // 3. Click the discreet literature link / Kovács 2013 citation chip in ActiveSectionCard
    expect(
      screen.getByTestId('active-section-literature-link'),
    ).toBeInTheDocument();
    const kovacsChip = screen
      .getAllByTestId('active-section-citation-chip')
      .find((chip) => chip.getAttribute('data-citation-id') === 'kovacs-2013');
    expect(kovacsChip).toBeDefined();
    await user.click(kovacsChip!);

    expect(screen.getByTestId('pillar-tab-literature')).toHaveAttribute(
      'aria-selected',
      'true',
    );
    const focusedCard = screen
      .getAllByTestId('literature-card')
      .find((card) => card.getAttribute('data-citation-id') === 'kovacs-2013');
    expect(focusedCard).toHaveAttribute('data-active', 'true');
  });

  it('C-01 regresszió: a ConceptsPillar tematikus pillér szűrői és a LiteraturePillar mű-szűrői kattintás után is aktívak maradnak és valóban szűrik a listát', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-knowledge-graph'));
    await user.click(await screen.findByTestId('pillar-tab-concepts'));

    // Initial state: all concepts visible
    const allConceptsCount = screen.getAllByTestId('concept-card').length;
    expect(allConceptsCount).toBeGreaterThan(3);

    // Click 2nd thematic pillar filter (harmony-tonality)
    const harmonyFilter = screen.getByTestId(
      'concept-pillar-filter-harmony-tonality',
    );
    await user.click(harmonyFilter);
    expect(harmonyFilter).toHaveAttribute('aria-pressed', 'true');
    const harmonyCards = screen.getAllByTestId('concept-card');
    expect(harmonyCards.length).toBeGreaterThan(0);
    expect(harmonyCards.length).toBeLessThan(allConceptsCount);
    // Active concept automatically switches to first element in filtered pillar
    expect(harmonyCards[0]).toHaveAttribute('data-active', 'true');
    expect(screen.getByTestId('concept-detail-panel')).toHaveTextContent(
      'Nápolyi szext csúcspont és picardiai terc',
    );

    // Click 3rd thematic pillar filter (performance-practice)
    const perfFilter = screen.getByTestId(
      'concept-pillar-filter-performance-practice',
    );
    await user.click(perfFilter);
    expect(perfFilter).toHaveAttribute('aria-pressed', 'true');
    expect(harmonyFilter).toHaveAttribute('aria-pressed', 'false');
    const perfCards = screen.getAllByTestId('concept-card');
    expect(perfCards.length).toBeGreaterThan(0);
    expect(perfCards.length).toBeLessThan(allConceptsCount);
    expect(perfCards[0]).toHaveAttribute('data-active', 'true');

    // Literature pillar: highlight a Bartók-only citation first, then filter by Bach
    await user.click(screen.getByTestId('pillar-tab-literature'));
    expect(screen.getAllByTestId('literature-card')).toHaveLength(157);

    const kovacsFocusBtn = screen
      .getAllByTestId('literature-focus-btn')
      .find((btn) => btn.getAttribute('data-citation-id') === 'kovacs-2013');
    expect(kovacsFocusBtn).toBeDefined();
    await user.click(kovacsFocusBtn!);
    expect(kovacsFocusBtn).toHaveAttribute('aria-pressed', 'true');

    const workSelect = screen.getByTestId('literature-work-select');
    await user.selectOptions(workSelect, 'bach-bwv582');
    expect(workSelect).toHaveValue('bach-bwv582');
    const filteredLitCards = screen.getAllByTestId('literature-card');
    expect(filteredLitCards.length).toBeGreaterThan(0);
    expect(filteredLitCards.length).toBeLessThan(16);
    expect(
      filteredLitCards.some(
        (card) => card.getAttribute('data-citation-id') === 'kovacs-2013',
      ),
    ).toBe(false);

    // Wave 26: Lista nézet toggle in LiteraturePillar + 1-click jump to 7th Library shelf (portals)
    await user.click(screen.getByTestId('literature-view-list-btn'));
    expect(screen.getByTestId('literature-bibliography-list')).toBeInTheDocument();
    await user.click(screen.getByTestId('literature-open-portals-btn'));
    expect(await screen.findByTestId('library-view')).toBeInTheDocument();
    expect(screen.getByTestId('library-shelf-filter-portals')).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    // Universal Contextual Back button returns seamlessly to KnowledgeGraph
    await user.click(screen.getByTestId('contextual-back-btn'));
    expect(screen.getByTestId('knowledge-graph-view')).toBeInTheDocument();
  });

  it('W-01 regresszió: a ConceptsPillar szakasz-ugrás az aktív (nem első) felvétel időbélyegét és a kurátori kalibrációt használja', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    // Open Bartók Sz. 106 and switch recording to Vasily Petrenko (III. Adagio = 1104s -> 18:24, vs Reiner 848s -> 14:08)
    await openWorkFromCatalog(user, 'bartok-sz106');
    await user.click(screen.getByTestId('player-tab-ab'));
    const petrenkoOption = screen
      .getAllByTestId('recording-option')
      .find(
        (opt) =>
          opt.getAttribute('data-recording-id') === 'bartok-sz106-petrenko',
      );
    expect(petrenkoOption).toBeDefined();
    await user.click(petrenkoOption!);
    expect(petrenkoOption).toHaveAttribute('data-active', 'true');

    // Navigate to KnowledgeGraph -> Concepts -> node-arch-form-bartok
    await user.click(screen.getByTestId('nav-knowledge-graph'));
    await user.click(await screen.findByTestId('pillar-tab-concepts'));

    const archCard = screen
      .getAllByTestId('concept-card')
      .find(
        (card) => card.getAttribute('data-concept-id') === 'node-arch-form-bartok',
      );
    expect(archCard).toBeDefined();
    await user.click(archCard!);

    const adagioJumpBtn = screen
      .getAllByTestId('concept-section-jump-btn')
      .find((btn) => btn.getAttribute('data-section-id') === 'sz106-mvt3');
    expect(adagioJumpBtn).toBeDefined();
    expect(adagioJumpBtn).toHaveAttribute(
      'data-recording-id',
      'bartok-sz106-petrenko',
    );
    expect(adagioJumpBtn).toHaveTextContent('18:24');

    await user.click(adagioJumpBtn!);

    expect(screen.getByTestId('player-view')).toBeInTheDocument();
    expect(screen.getByTestId('player-current-time')).toHaveTextContent(
      '18:24',
    );
    expect(screen.getByTestId('active-section-title')).toHaveTextContent(
      'III. Adagio',
    );
    await user.click(screen.getByTestId('player-tab-ab'));
    const activePetrenko = screen
      .getAllByTestId('recording-option')
      .find(
        (opt) =>
          opt.getAttribute('data-recording-id') === 'bartok-sz106-petrenko',
      );
    expect(activePetrenko).toHaveAttribute('data-active', 'true');
  });

  it('W-02 regresszió: a pillér fülek ArrowRight, ArrowLeft, Home és End billentyűkre váltanak és átadják a DOM fókuszt', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-knowledge-graph'));

    const composersTab = screen.getByTestId('pillar-tab-composers');
    const conceptsTab = screen.getByTestId('pillar-tab-concepts');
    const performersTab = screen.getByTestId('pillar-tab-performers');
    const literatureTab = screen.getByTestId('pillar-tab-literature');
    const lineageTab = screen.getByTestId('pillar-tab-lineage');

    composersTab.focus();
    expect(composersTab).toHaveFocus();

    await user.keyboard('{ArrowRight}');
    expect(conceptsTab).toHaveAttribute('aria-selected', 'true');
    expect(conceptsTab).toHaveFocus();

    await user.keyboard('{End}');
    expect(lineageTab).toHaveAttribute('aria-selected', 'true');
    expect(lineageTab).toHaveFocus();

    await user.keyboard('{ArrowLeft}');
    expect(literatureTab).toHaveAttribute('aria-selected', 'true');
    expect(literatureTab).toHaveFocus();

    await user.keyboard('{ArrowLeft}');
    expect(performersTab).toHaveAttribute('aria-selected', 'true');
    expect(performersTab).toHaveFocus();

    await user.keyboard('{Home}');
    expect(composersTab).toHaveAttribute('aria-selected', 'true');
    expect(composersTab).toHaveFocus();
  });

  it('Wave 3: megjeleníti a zeneszerzői portrégalériát, életrajzi idővonalat, örökséget, kulcsműveket, Wikipédia attribúciót és idővonal-ugrást', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-knowledge-graph'));

    const detailPanel = screen.getByTestId('composer-detail-panel');
    const figure = within(detailPanel).getByTestId('portrait-gallery-figure');
    const portraitImg = within(figure).getByRole('img');
    expect(portraitImg).toHaveAttribute(
      'alt',
      expect.stringContaining('Johann Sebastian Bach'),
    );
    expect(portraitImg).toHaveAttribute(
      'src',
      expect.stringContaining('portraits/bach.jpg'),
    );

    const commonsLink = within(figure).getByTestId('portrait-commons-link');
    expect(commonsLink).toHaveAttribute(
      'href',
      'https://commons.wikimedia.org/wiki/File:Johann_Sebastian_Bach.jpg',
    );
    expect(commonsLink).toHaveAttribute('target', '_blank');
    expect(commonsLink).toHaveAttribute('rel', 'noopener noreferrer');

    expect(
      within(detailPanel).getByTestId('composer-biography-facts'),
    ).toHaveTextContent('1685. március 31.');
    expect(
      within(detailPanel).getByTestId('composer-biography-narrative'),
    ).toHaveTextContent('Tamás-templom');
    expect(
      within(detailPanel).getByTestId('composer-legacy-section'),
    ).toHaveTextContent('Mendelssohn');
    expect(
      within(detailPanel).getByTestId('composer-key-works'),
    ).toHaveTextContent('Brandenburgi versenyek');

    const wikiLink = within(detailPanel).getByTestId('composer-wikipedia-link');
    expect(wikiLink).toHaveAttribute(
      'href',
      'https://en.wikipedia.org/wiki/Johann_Sebastian_Bach',
    );
    expect(
      within(detailPanel).getByTestId('composer-wikipedia-attribution'),
    ).toHaveTextContent('CC BY-SA 4.0');

    // Timeline highlighted work jump buttons open Bach BWV 582, BWV 248 and BWV 988 in PlayerView
    const timelineOpenBtns = within(detailPanel).getAllByTestId(
      'timeline-open-work-btn',
    );
    expect(timelineOpenBtns).toHaveLength(3);
    const bwv582TimelineBtn = timelineOpenBtns.find(
      (btn) => btn.getAttribute('data-work-id') === 'bach-bwv582',
    )!;
    expect(bwv582TimelineBtn).toBeDefined();
    await user.click(bwv582TimelineBtn);
    expect(screen.getByTestId('player-view')).toHaveTextContent(
      'c-moll passacaglia és fúga, BWV 582',
    );
  });

  it('Wave 3 / Wave 23: megjeleníti az előadói portrékat (Reitze Smits, Constantinos Carydis, David Goode), pályamérföldköveket, monogram fallbacket (Juraj Valčuha, Vladimir Fedoseyev) és hibás kép onError fallbacket', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-knowledge-graph'));
    await user.click(await screen.findByTestId('pillar-tab-performers'));

    // Default first performer is Reitze Smits -> Wave 23 curated portrait (reitze-smits.jpg, 38% 34%, no commonsUrl)
    const detailPanel = screen.getByTestId('performer-detail-panel');
    expect(detailPanel).toHaveTextContent('Reitze Smits');
    const smitsFigure = within(detailPanel).getByTestId(
      'portrait-gallery-figure',
    );
    const smitsImg = within(smitsFigure).getByRole('img');
    expect(smitsImg).toHaveAttribute(
      'src',
      expect.stringContaining('portraits/reitze-smits.jpg'),
    );
    expect(smitsImg).toHaveStyle({ objectPosition: '38% 34%' });
    expect(smitsFigure).toHaveTextContent('Családi kurátori portré · Zenei Szalon');
    expect(
      within(smitsFigure).queryByTestId('portrait-commons-link'),
    ).not.toBeInTheDocument();
    expect(
      within(detailPanel).getByTestId('performer-career-highlights'),
    ).toHaveTextContent('All of Bach');
    expect(
      within(detailPanel).getByTestId('performer-wikipedia-link'),
    ).toHaveAttribute('href', 'https://nl.wikipedia.org/wiki/Reitze_Smits');

    // Switch to Constantinos Carydis -> Wave 23 curated portrait (constantinos-carydis.jpg, 50% 24%, no commonsUrl)
    const carydisCard = screen
      .getAllByTestId('performer-card')
      .find(
        (card) =>
          card.getAttribute('data-performer-id') === 'constantinos-carydis',
      );
    expect(carydisCard).toBeDefined();
    await user.click(carydisCard!);
    const carydisFigure = within(detailPanel).getByTestId(
      'portrait-gallery-figure',
    );
    const carydisImg = within(carydisFigure).getByRole('img');
    expect(carydisImg).toHaveAttribute(
      'src',
      expect.stringContaining('portraits/constantinos-carydis.jpg'),
    );
    expect(carydisImg).toHaveStyle({ objectPosition: '50% 24%' });
    expect(carydisFigure).toHaveTextContent(
      'Családi kurátori portré · Zenei Szalon',
    );
    expect(
      within(carydisFigure).queryByTestId('portrait-commons-link'),
    ).not.toBeInTheDocument();

    // Switch to David Goode -> Wave 16 curated portrait (david-goode.jpg, center 18%, no commonsUrl)
    const goodeCard = screen
      .getAllByTestId('performer-card')
      .find((card) => card.getAttribute('data-performer-id') === 'david-goode');
    expect(goodeCard).toBeDefined();
    await user.click(goodeCard!);
    const goodeFigure = within(detailPanel).getByTestId(
      'portrait-gallery-figure',
    );
    const goodeImg = within(goodeFigure).getByRole('img');
    expect(goodeImg).toHaveAttribute(
      'src',
      expect.stringContaining('portraits/david-goode.jpg'),
    );
    expect(goodeImg).toHaveStyle({ objectPosition: 'center 18%' });
    expect(goodeFigure).toHaveTextContent('Családi kurátori portré · Zenei Szalon');
    expect(
      within(goodeFigure).queryByTestId('portrait-commons-link'),
    ).not.toBeInTheDocument();

    // Switch to Juraj Valčuha -> remaining monogram fallback (JV)
    const valcuhaCard = screen
      .getAllByTestId('performer-card')
      .find(
        (card) => card.getAttribute('data-performer-id') === 'juraj-valcuha',
      );
    expect(valcuhaCard).toBeDefined();
    await user.click(valcuhaCard!);
    expect(
      within(detailPanel).getByTestId('portrait-fallback'),
    ).toHaveTextContent('JV');

    // Switch to Vladimir Fedoseyev -> remaining monogram fallback (VF)
    const fedoseyevCard = screen
      .getAllByTestId('performer-card')
      .find((card) => card.getAttribute('data-performer-id') === 'fedoseyev');
    expect(fedoseyevCard).toBeDefined();
    await user.click(fedoseyevCard!);
    expect(
      within(detailPanel).getByTestId('portrait-fallback'),
    ).toHaveTextContent('VF');

    // Switch to Vasily Petrenko -> real portrait with 68% 18% objectPosition + Commons link
    const petrenkoCard = screen
      .getAllByTestId('performer-card')
      .find(
        (card) => card.getAttribute('data-performer-id') === 'vasily-petrenko',
      );
    expect(petrenkoCard).toBeDefined();
    await user.click(petrenkoCard!);

    const petrenkoFigure = within(detailPanel).getByTestId(
      'portrait-gallery-figure',
    );
    const petrenkoImg = within(petrenkoFigure).getByRole('img');
    expect(petrenkoImg).toHaveAttribute(
      'src',
      expect.stringContaining('portraits/vasily-petrenko.jpg'),
    );
    expect(petrenkoImg).toHaveStyle({ objectPosition: '68% 18%' });
    expect(
      within(petrenkoFigure).getByTestId('portrait-commons-link'),
    ).toHaveAttribute(
      'href',
      'https://commons.wikimedia.org/wiki/File:Vasily_Eduardovich_Petrenko.jpg',
    );

    // Simulate image load error -> gracefully falls back to VP monogram medallion
    fireEvent.error(petrenkoImg);
    expect(
      within(petrenkoFigure).getByTestId('portrait-fallback'),
    ).toHaveTextContent('VP');

    // W6-02 regression: switching A -> B -> A resets failedFileName so image retries on return
    const haitinkCard = screen
      .getAllByTestId('performer-card')
      .find(
        (card) => card.getAttribute('data-performer-id') === 'bernard-haitink',
      );
    expect(haitinkCard).toBeDefined();
    await user.click(haitinkCard!);

    const haitinkImg = within(
      within(detailPanel).getByTestId('portrait-gallery-figure'),
    ).getByRole('img');
    expect(haitinkImg).toHaveAttribute(
      'src',
      expect.stringContaining('portraits/bernard-haitink.jpg'),
    );

    await user.click(petrenkoCard!);
    const retriedPetrenkoFigure = within(detailPanel).getByTestId(
      'portrait-gallery-figure',
    );
    expect(
      within(retriedPetrenkoFigure).queryByTestId('portrait-fallback'),
    ).not.toBeInTheDocument();
    expect(
      within(retriedPetrenkoFigure).getByRole('img'),
    ).toHaveAttribute(
      'src',
      expect.stringContaining('portraits/vasily-petrenko.jpg'),
    );
  });

  it('Wave 4: a Tudástár irányított olvasási sávja (knowledge-usage-cue) fülváltásra dinamikusan frissül', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-knowledge-graph'));

    const usageCue = screen.getByTestId('knowledge-usage-cue');
    expect(usageCue).toHaveTextContent('zeneszerzőt');

    await user.click(screen.getByTestId('pillar-tab-concepts'));
    expect(usageCue).toHaveTextContent('zenei fogalmat');

    await user.click(screen.getByTestId('pillar-tab-performers'));
    expect(usageCue).toHaveTextContent('karmestert');

    await user.click(screen.getByTestId('pillar-tab-literature'));
    expect(usageCue).toHaveTextContent('szakirodalmi kártyák');

    await user.click(screen.getByTestId('pillar-tab-lineage'));
    expect(usageCue).toHaveTextContent('hatásláncot');
  });

  it('Wave 6: teljes szélességű felső választósáv, 28 zenei fogalom inline szűrővel, előadói szerepkör-szűrő és Könyvtár gomb', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-knowledge-graph'));

    // Composers pillar uses full-width editorial layout with top selector ribbon
    expect(document.querySelector('.knowledge-editorial-layout')).not.toBeNull();
    expect(document.querySelector('.knowledge-selector-ribbon')).not.toBeNull();
    expect(screen.getByTestId('composer-detail-panel')).toHaveClass(
      'knowledge-detail-panel--full',
    );

    // Concepts pillar shows all 78 concepts and supports inline accent-insensitive filtering
    await user.click(screen.getByTestId('pillar-tab-concepts'));
    expect(screen.getByTestId('pillar-tab-concepts')).toHaveTextContent('78');
    expect(screen.getAllByTestId('concept-card')).toHaveLength(78);
    expect(screen.getByTestId('concept-detail-panel')).toHaveClass(
      'knowledge-detail-panel--full',
    );

    const conceptsFilterInput = screen.getByTestId('concepts-filter-input');
    await user.type(conceptsFilterInput, 'frig');
    const frigCards = screen.getAllByTestId('concept-card');
    expect(frigCards.length).toBeGreaterThanOrEqual(1);
    const modalCard = frigCards.find(
      (card) =>
        card.getAttribute('data-concept-id') ===
        'node-modal-scales-phrygian-acoustic',
    );
    expect(modalCard).toBeDefined();
    await user.click(modalCard!);
    expect(screen.getByTestId('concept-detail-panel')).toHaveTextContent(
      'Modális hangsorok',
    );

    await user.click(screen.getByTestId('concepts-filter-clear-btn'));
    expect(screen.getAllByTestId('concept-card')).toHaveLength(78);

    // Performers pillar role filter auto-switches active performer when current performer is filtered out
    await user.click(screen.getByTestId('pillar-tab-performers'));
    expect(screen.getByTestId('performer-detail-panel')).toHaveTextContent(
      'Reitze Smits',
    );

    await user.click(screen.getByTestId('performer-role-filter-zongoramuvesz'));
    const pianistCards = screen.getAllByTestId('performer-card');
    expect(pianistCards).toHaveLength(24);
    expect(pianistCards[0]).toHaveAttribute('data-active', 'true');
    expect(screen.getByTestId('performer-detail-panel')).toHaveTextContent(
      'Vladimir Horowitz',
    );

    // Wave 20 role filter: csembalóművész (1: Jean Rondeau)
    await user.click(screen.getByTestId('performer-role-filter-csembalomuvesz'));
    expect(screen.getAllByTestId('performer-card')).toHaveLength(1);
    expect(screen.getByTestId('performer-detail-panel')).toHaveTextContent(
      'Jean Rondeau',
    );

    // Role filters: tenor/bariton (6), szoprán (11), hegedűművész (7), együttes (43)
    await user.click(screen.getByTestId('performer-role-filter-tenor'));
    expect(screen.getAllByTestId('performer-card')).toHaveLength(6);
    await user.click(screen.getByTestId('performer-role-filter-szopran'));
    expect(screen.getAllByTestId('performer-card')).toHaveLength(11);
    expect(screen.getByTestId('performer-detail-panel')).toHaveTextContent(
      'Baráth Emőke',
    );
    await user.click(screen.getByTestId('performer-role-filter-hegedumuvesz'));
    expect(screen.getAllByTestId('performer-card')).toHaveLength(7);
    await user.click(screen.getByTestId('performer-role-filter-egyuttes'));
    expect(screen.getAllByTestId('performer-card')).toHaveLength(44);
    expect(screen.getByTestId('performer-detail-panel')).toHaveTextContent(
      'alapítva: 2007',
    );

    // Living composer Dubrovay László renders "szül. 1943" without undefined and displays painterly portrait dubrovay.jpg
    await user.click(screen.getByTestId('pillar-tab-composers'));
    const dubrovayCard = screen
      .getAllByTestId('composer-card')
      .find((card) => card.getAttribute('data-composer-id') === 'dubrovay')!;
    expect(dubrovayCard).toHaveTextContent('szül. 1943');
    expect(dubrovayCard).not.toHaveTextContent('undefined');
    await user.click(dubrovayCard);
    const dubrovayDetail = screen.getByTestId('composer-detail-panel');
    expect(dubrovayDetail).toHaveTextContent('szül. 1943');
    expect(dubrovayDetail).not.toHaveTextContent('undefined');
    expect(dubrovayDetail).not.toHaveTextContent('Elhunyt');
    const dubrovayFigure = within(dubrovayDetail).getByTestId(
      'portrait-gallery-figure',
    );
    const dubrovayImg = within(dubrovayFigure).getByRole('img');
    expect(dubrovayImg).toHaveAttribute(
      'src',
      expect.stringContaining('portraits/dubrovay.jpg'),
    );
    expect(dubrovayImg).toHaveStyle({ objectPosition: 'center 20%' });
    expect(dubrovayFigure).toHaveTextContent('Családi kurátori portré · Zenei Szalon');
    expect(
      within(dubrovayFigure).queryByTestId('portrait-commons-link'),
    ).not.toBeInTheDocument();
    fireEvent.error(dubrovayImg);
    expect(within(dubrovayFigure).getByTestId('portrait-fallback')).toHaveTextContent(
      'DL',
    );
    expect(
      within(dubrovayDetail).getByTestId('composer-wikipedia-hu-link'),
    ).toHaveAttribute('href', 'https://hu.wikipedia.org/wiki/Dubrovay_L%C3%A1szl%C3%B3');
    expect(
      within(dubrovayDetail).queryByTestId('composer-wikipedia-link'),
    ).not.toBeInTheDocument();

    // Literature pillar keeps backwards compatibility and provides direct jump to full LibraryView
    await user.click(screen.getByTestId('pillar-tab-literature'));
    const openLibBtn = screen.getByTestId('literature-open-library-btn');
    expect(openLibBtn).toHaveTextContent(
      'Megnyitás a teljes Könyvtárban (Wikipédia + kották)',
    );
    await user.click(openLibBtn);
    expect(await screen.findByTestId('library-view')).toBeInTheDocument();
  });

  it('Wave 7: hitelesített Magyar és Angol Wikipédia linkek a Zeneszerzők, Előadók és Fogalmak (28 db) nézetekben', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-knowledge-graph'));

    // 1. ComposersPillar: Bach has both HU + EN Wikipedia links
    const composerPanel = screen.getByTestId('composer-detail-panel');
    expect(
      within(composerPanel).getByTestId('composer-wikipedia-hu-link'),
    ).toHaveAttribute(
      'href',
      'https://hu.wikipedia.org/wiki/Johann_Sebastian_Bach',
    );
    expect(
      within(composerPanel).getByTestId('composer-wikipedia-link'),
    ).toHaveAttribute(
      'href',
      'https://en.wikipedia.org/wiki/Johann_Sebastian_Bach',
    );

    // 2. ConceptsPillar: dual-language concept (Fúga) vs EN-only concept (Hídforma)
    await user.click(screen.getByTestId('pillar-tab-concepts'));
    const fugueCard = screen
      .getAllByTestId('concept-card')
      .find(
        (card) =>
          card.getAttribute('data-concept-id') === 'node-fugue-architecture',
      )!;
    await user.click(fugueCard);

    const fugueWikiBox = screen.getByTestId('concept-wiki-links');
    expect(
      within(fugueWikiBox).getByTestId('concept-wiki-link-wikipedia-hu'),
    ).toHaveAttribute('href', 'https://hu.wikipedia.org/wiki/F%C3%BAga');
    expect(
      within(fugueWikiBox).getByTestId('concept-wiki-link-wikipedia-en'),
    ).toHaveAttribute('href', 'https://en.wikipedia.org/wiki/Fugue');

    const archCard = screen
      .getAllByTestId('concept-card')
      .find(
        (card) =>
          card.getAttribute('data-concept-id') === 'node-arch-form-bartok',
      )!;
    await user.click(archCard);
    const archWikiBox = screen.getByTestId('concept-wiki-links');
    expect(
      within(archWikiBox).queryByTestId('concept-wiki-link-wikipedia-hu'),
    ).not.toBeInTheDocument();
    expect(
      within(archWikiBox).getByTestId('concept-wiki-link-wikipedia-en'),
    ).toHaveAttribute('href', 'https://en.wikipedia.org/wiki/Arch_form');

    // 3. PerformersPillar: Reitze Smits has only NL link, Fritz Reiner has HU (Reiner Frigyes) + EN
    await user.click(screen.getByTestId('pillar-tab-performers'));
    const performerPanel = screen.getByTestId('performer-detail-panel');
    expect(
      within(performerPanel).queryByTestId('performer-wikipedia-hu-link'),
    ).not.toBeInTheDocument();
    expect(
      within(performerPanel).getByTestId('performer-wikipedia-link'),
    ).toHaveAttribute('href', 'https://nl.wikipedia.org/wiki/Reitze_Smits');

    const reinerCard = screen
      .getAllByTestId('performer-card')
      .find(
        (card) => card.getAttribute('data-performer-id') === 'fritz-reiner',
      )!;
    await user.click(reinerCard);
    expect(
      within(performerPanel).getByTestId('performer-wikipedia-hu-link'),
    ).toHaveAttribute('href', 'https://hu.wikipedia.org/wiki/Reiner_Frigyes');
    expect(
      within(performerPanel).getByTestId('performer-wikipedia-link'),
    ).toHaveAttribute('href', 'https://en.wikipedia.org/wiki/Fritz_Reiner');
  });

  it('Wave 9A: múzeumi keretes (variant="museum") portrét használ a Zeneszerzők és Előadók fő fejlécében, miközben a felső választósáv kör marad', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-knowledge-graph'));

    // ComposersPillar: ribbon uses circle, detail panel hero uses museum
    const composerRibbonAvatar = within(
      screen.getAllByTestId('composer-card')[0]!,
    ).getByTestId('portrait-avatar-sm');
    expect(composerRibbonAvatar).toHaveAttribute('data-variant', 'circle');

    const composerFigure = within(
      screen.getByTestId('composer-detail-panel'),
    ).getByTestId('portrait-gallery-figure');
    expect(composerFigure).toHaveAttribute('data-variant', 'museum');
    expect(
      within(composerFigure).getByTestId('portrait-avatar-lg'),
    ).toHaveAttribute('data-variant', 'museum');

    // PerformersPillar: ribbon uses circle, detail panel hero uses museum (both image and fallback)
    await user.click(screen.getByTestId('pillar-tab-performers'));
    const performerPanel = screen.getByTestId('performer-detail-panel');
    const smitsFigure = within(performerPanel).getByTestId(
      'portrait-gallery-figure',
    );
    expect(smitsFigure).toHaveAttribute('data-variant', 'museum');
    expect(within(smitsFigure).getByTestId('portrait-avatar-lg')).toHaveAttribute(
      'data-variant',
      'museum',
    );

    const valcuhaCard = screen
      .getAllByTestId('performer-card')
      .find(
        (card) => card.getAttribute('data-performer-id') === 'juraj-valcuha',
      )!;
    await user.click(valcuhaCard);
    const valcuhaFigure = within(performerPanel).getByTestId(
      'portrait-gallery-figure',
    );
    expect(valcuhaFigure).toHaveAttribute('data-variant', 'museum');
    expect(
      within(valcuhaFigure).getByTestId('portrait-fallback'),
    ).toHaveAttribute('data-variant', 'museum');

    const kleiberCard = screen
      .getAllByTestId('performer-card')
      .find(
        (card) => card.getAttribute('data-performer-id') === 'carlos-kleiber',
      )!;
    expect(
      within(kleiberCard).getByTestId('portrait-avatar-sm'),
    ).toHaveAttribute('data-variant', 'circle');
    await user.click(kleiberCard);
    expect(
      within(performerPanel).getByTestId('portrait-avatar-lg'),
    ).toHaveAttribute('data-variant', 'museum');
  });

  it('Wave 14: Maurice Ravel társszerzőként mutatja az Egy kiállítás képei művet, Vladimir Fedoseyev pedig jogtiszta VF monogramot kap', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-knowledge-graph'));

    // Select Maurice Ravel in ComposersPillar -> shows mussorgsky-pictures via coComposerIds
    const ravelCard = screen
      .getAllByTestId('composer-card')
      .find((card) => card.getAttribute('data-composer-id') === 'ravel')!;
    expect(ravelCard).toBeDefined();
    await user.click(ravelCard);

    const composerPanel = screen.getByTestId('composer-detail-panel');
    expect(composerPanel).toHaveTextContent('Maurice Ravel');
    const ravelOpenBtns = within(composerPanel).getAllByTestId(
      'composer-open-work-btn',
    );
    expect(
      ravelOpenBtns.map((btn) => btn.getAttribute('data-work-id')),
    ).toEqual(['mussorgsky-pictures', 'ravel-bolero']);

    // Switch to PerformersPillar and select Vladimir Fedoseyev -> VF monogram medallion
    await user.click(screen.getByTestId('pillar-tab-performers'));
    const fedoseyevCard = screen
      .getAllByTestId('performer-card')
      .find((card) => card.getAttribute('data-performer-id') === 'fedoseyev')!;
    expect(fedoseyevCard).toBeDefined();
    await user.click(fedoseyevCard);

    const performerPanel = screen.getByTestId('performer-detail-panel');
    expect(performerPanel).toHaveTextContent('Vladimir Fedoseyev');
    expect(
      within(performerPanel).getByTestId('portrait-fallback'),
    ).toHaveTextContent('VF');
  });

  it('Wave 21-22 / Wave 33 / Wave 36 / Wave 41 / Wave 42 / Wave 43: az 5. pillér (Idővonal és hatásláncok) 53 időrendi zeneszerzőt, 16 hatásláncot, Bach és modernista-metál összehasonlító táblázatot, beágyazott videókat, forráskritikai jegyzeteket és 1 kattintásos kereszt-navigációt nyújt', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-knowledge-graph'));
    const lineageTab = screen.getByTestId('pillar-tab-lineage');
    expect(lineageTab).toHaveTextContent('Idővonal és hatásláncok');
    expect(lineageTab).toHaveTextContent('17');

    await user.click(lineageTab);
    expect(lineageTab).toHaveAttribute('aria-selected', 'true');

    // Chronological timeline renders all 57 composers from Ugariti hurrita írnok (Kr. e. 1400) to Max Richter (1966)
    const timeline = screen.getByTestId('composer-chronology-timeline');
    const chips = within(timeline).getAllByTestId('chronology-composer-chip');
    expect(chips).toHaveLength(57);
    expect(chips[0]).toHaveAttribute('data-composer-id', 'hurrian-scribe');
    expect(chips[0]).toHaveTextContent('Kr. e. 1400 körül');
    expect(chips[56]).toHaveAttribute('data-composer-id', 'max-richter');
    expect(chips[56]).toHaveTextContent('szül. 1966');

    // Default thread is lineage-master-pupil -> 17 thread pills, Liszt is highlighted, Corelli is not, no comparison table
    expect(screen.getAllByTestId('lineage-thread-pill')).toHaveLength(17);
    expect(
      screen.queryByTestId('lineage-comparison-table'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByTestId('lineage-scholarly-footnotes'),
    ).not.toBeInTheDocument();

    const lisztChip = chips.find(
      (chip) => chip.getAttribute('data-composer-id') === 'liszt',
    );
    const corelliChip = chips.find(
      (chip) => chip.getAttribute('data-composer-id') === 'corelli',
    );
    expect(lisztChip).toHaveAttribute('data-in-active-thread', 'true');
    expect(corelliChip).toHaveAttribute('data-in-active-thread', 'false');

    // Switch to 6th thread (lineage-bach-modern-legacy) -> comparison table (10 rows) and scholarly footnotes (3 notes) render
    const bachModernPill = screen
      .getAllByTestId('lineage-thread-pill')
      .find(
        (pill) =>
          pill.getAttribute('data-thread-id') === 'lineage-bach-modern-legacy',
      )!;
    expect(bachModernPill).toBeDefined();
    await user.click(bachModernPill);
    expect(bachModernPill).toHaveAttribute('data-active', 'true');
    expect(screen.getByTestId('lineage-thread-detail')).toHaveTextContent(
      'Bach szerkezeti öröksége: a barokk ellenponttól a jazzig, a rockig és az elektronikáig',
    );
    expect(screen.getAllByTestId('lineage-step-card')).toHaveLength(5);

    const comparisonBlock = screen.getByTestId('lineage-comparison-table');
    expect(comparisonBlock).toHaveClass('lineage-comparison-block');
    expect(
      comparisonBlock.querySelectorAll('table.lineage-comparison-table tbody tr'),
    ).toHaveLength(10);
    expect(comparisonBlock).toHaveTextContent('Jacques Loussier Trio');
    expect(comparisonBlock).toHaveTextContent('Christian Petzold');
    expect(comparisonBlock).toHaveTextContent('Wendy Carlos');
    expect(comparisonBlock).toHaveTextContent('Procol Harum');

    const footnotesBox = screen.getByTestId('lineage-scholarly-footnotes');
    expect(footnotesBox).toHaveClass('lineage-footnotes-box');
    expect(
      footnotesBox.querySelectorAll('ul.lineage-footnotes-list li'),
    ).toHaveLength(3);
    expect(footnotesBox).toHaveTextContent('BWV Anh. 114');
    expect(footnotesBox).toHaveTextContent('BWV 565');
    expect(footnotesBox).toHaveTextContent('I - vi - IV - V');

    // Wave 36: Switch to 12th thread (lineage-rhythm-percussive-strings) -> custom comparison header, 8 rows, 3 footnotes, 3 embedded videos
    const rhythmMetalPill = screen
      .getAllByTestId('lineage-thread-pill')
      .find(
        (pill) =>
          pill.getAttribute('data-thread-id') ===
          'lineage-rhythm-percussive-strings',
      )!;
    expect(rhythmMetalPill).toBeDefined();
    await user.click(rhythmMetalPill);
    expect(rhythmMetalPill).toHaveAttribute('data-active', 'true');
    const metalTable = screen.getByTestId('lineage-comparison-table');
    expect(metalTable).toHaveTextContent(
      'Modernista ritmuselv a progresszív rockban és a metálban',
    );
    expect(metalTable).toHaveTextContent('Ritmikai és szerkezeti kapcsolat');
    expect(
      metalTable.querySelectorAll('table.lineage-comparison-table tbody tr'),
    ).toHaveLength(8);
    expect(metalTable).toHaveTextContent('Metallica');
    expect(metalTable).toHaveTextContent('Black Sabbath');
    expect(metalTable).toHaveTextContent('King Crimson');
    const lineageVideos = screen.getByTestId('lineage-related-videos');
    expect(
      within(lineageVideos).getAllByTestId('related-video-card'),
    ).toHaveLength(3);

    // Switch to thread 4 (lineage-pastorale-festive) -> Corelli lights up and optional table/footnotes disappear
    const pastoralePill = screen
      .getAllByTestId('lineage-thread-pill')
      .find(
        (pill) =>
          pill.getAttribute('data-thread-id') === 'lineage-pastorale-festive',
      )!;
    await user.click(pastoralePill);
    expect(pastoralePill).toHaveAttribute('data-active', 'true');
    expect(
      screen.queryByTestId('lineage-comparison-table'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByTestId('lineage-scholarly-footnotes'),
    ).not.toBeInTheDocument();
    expect(screen.getByTestId('lineage-thread-detail')).toHaveTextContent(
      'A pásztorzene és az ünnepi polifónia évszázadai',
    );
    expect(
      within(timeline)
        .getAllByTestId('chronology-composer-chip')
        .find((chip) => chip.getAttribute('data-composer-id') === 'corelli'),
    ).toHaveAttribute('data-in-active-thread', 'true');

    // Steps and bridge connectors render cleanly
    const stepCards = screen.getAllByTestId('lineage-step-card');
    expect(stepCards).toHaveLength(6);
    expect(screen.getAllByTestId('lineage-bridge')).toHaveLength(5);

    // Enable layman layer via ProfileMenu -> shows thread layman-callout + step layman notes
    await user.click(screen.getByTestId('profile-menu-trigger'));
    await user.click(screen.getByTestId('layman-layer-toggle'));
    await user.keyboard('{Escape}');
    expect(screen.getByTestId('layman-callout')).toBeInTheDocument();
    expect(screen.getAllByTestId('lineage-step-layman')).toHaveLength(6);

    // Clicking a timeline composer chip opens their biography in ComposersPillar
    await user.click(
      within(timeline)
        .getAllByTestId('chronology-composer-chip')
        .find((chip) => chip.getAttribute('data-composer-id') === 'corelli')!,
    );
    expect(screen.getByTestId('pillar-tab-composers')).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByTestId('composer-detail-panel')).toHaveTextContent(
      'Arcangelo Corelli',
    );

    // Return to Lineage pillar and test 1-click work jump from step card
    await user.click(screen.getByTestId('pillar-tab-lineage'));
    const arrauWorkBtn = screen
      .getAllByTestId('lineage-open-work-btn')
      .find((btn) => btn.getAttribute('data-work-id') === 'liszt-sonata-bminor')!;
    expect(arrauWorkBtn).toBeDefined();
    await user.click(arrauWorkBtn);
    expect(screen.getByTestId('player-view')).toHaveAttribute(
      'data-visible',
      'true',
    );
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'h-moll zongoraszonáta',
    );
  });

  it('WP29-B: a ConceptDiagram hozzáférhető SVG zeneelméleti ábrákat jelenít meg a leképezett fogalmaknál', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-knowledge-graph'));
    await user.click(await screen.findByTestId('pillar-tab-concepts'));

    const mappedCases = [
      {
        conceptId: 'node-sonata-form-architecture',
        diagramId: 'sonata-architecture',
      },
      {
        conceptId: 'node-fugue-architecture',
        diagramId: 'fugue-polyphony',
      },
      {
        conceptId: 'node-arch-form-bartok',
        diagramId: 'bartok-arch-form',
      },
      {
        conceptId: 'node-goldberg-canon-architecture',
        diagramId: 'goldberg-canon-matrix',
      },
    ];

    for (const testCase of mappedCases) {
      const card = screen
        .getAllByTestId('concept-card')
        .find(
          (element) =>
            element.getAttribute('data-concept-id') === testCase.conceptId,
        );
      expect(card).toBeDefined();
      await user.click(card!);

      const diagram = screen.getByTestId('concept-diagram');
      expect(diagram).toHaveAttribute('data-diagram-id', testCase.diagramId);

      const svg = within(diagram).getByRole('img');
      expect(svg.tagName.toLowerCase()).toBe('svg');
      expect(svg).toHaveAttribute('aria-label');
      expect(svg.getAttribute('aria-label')?.length).toBeGreaterThan(20);
    }

    // Unmapped concept does not render a diagram card
    const rubatoCard = screen
      .getAllByTestId('concept-card')
      .find(
        (element) =>
          element.getAttribute('data-concept-id') === 'node-rubato-agogics',
      );
    expect(rubatoCard).toBeDefined();
    await user.click(rubatoCard!);
    expect(screen.queryByTestId('concept-diagram')).not.toBeInTheDocument();
  });

  it('WP29-B: a LineagePillar helyi borítóképes műalkotás-triptichont jelenít meg és kattintással megnyitja a művet', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-knowledge-graph'));
    await user.click(screen.getByTestId('pillar-tab-lineage'));

    const triptych = screen.getByTestId('lineage-artwork-triptych');
    const cards = within(triptych).getAllByTestId('lineage-triptych-card');
    expect(cards).toHaveLength(3);

    for (const card of cards) {
      const img = within(card).getByRole('img');
      expect(img.getAttribute('src')).toMatch(/^\.\/covers\/.+\.jpg$/);
      expect(img.getAttribute('alt')?.length).toBeGreaterThan(5);
    }

    // Clicking a triptych card opens that work directly in the Listening Room
    const firstWorkId = cards[0]!.getAttribute('data-work-id');
    expect(firstWorkId).toBe('liszt-sonata-bminor');
    await user.click(cards[0]!);

    expect(screen.getByTestId('player-view')).toHaveAttribute(
      'data-visible',
      'true',
    );
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'h-moll zongoraszonáta',
    );
  });
});
