import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../../App';
import {
  IMSLP_SCORE_ITEMS,
  getWorkExternalSources,
} from '../../data/librarySources';
import {
  createManualOnlyPlayerController,
  type PlayerControllerFactory,
} from '../../services/youtubePlayerAdapter';

const manualPlayerFactory: PlayerControllerFactory = (options) =>
  createManualOnlyPlayerController(options);

describe('Wave 6: Globális kereső (GlobalSearchBar) és 4. Könyvtár (LibraryView)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
  });

  it('GlobalSearchBar 1 kattintással ugrik fogalomra, zeneszerzőre és Könyvtár tételre, Escape-re bezárul', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    const searchInput = screen.getByTestId('global-search-input');

    // 1. Search "fríg" and jump directly to concept node-modal-scales-phrygian-acoustic
    await user.type(searchInput, 'fríg');
    const resultsPanel = screen.getByTestId('global-search-results');
    expect(resultsPanel).toBeInTheDocument();

    const conceptMatch = within(resultsPanel)
      .getAllByTestId('global-search-result-item')
      .find(
        (btn) =>
          btn.getAttribute('data-category') === 'concepts' &&
          btn.getAttribute('data-item-id') ===
            'node-modal-scales-phrygian-acoustic',
      );
    expect(conceptMatch).toBeDefined();
    await user.click(conceptMatch!);

    expect(
      screen.queryByTestId('global-search-results'),
    ).not.toBeInTheDocument();
    expect(
      await screen.findByTestId('knowledge-graph-view'),
    ).toBeInTheDocument();
    expect(screen.getByTestId('pillar-tab-concepts')).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByTestId('concept-detail-panel')).toHaveTextContent(
      'Modális hangsorok: fríg, dór, líd és akusztikus skála',
    );

    // 2. On KnowledgeGraph view the collapsible GlobalSearchBar auto-minimizes; reopen via Keresés button, search "Weimar", and jump to Liszt
    expect(screen.queryByTestId('global-search-input')).not.toBeInTheDocument();
    await user.click(screen.getByTestId('global-search-toggle-btn'));
    const kgSearchInput = screen.getByTestId('global-search-input');
    expect(kgSearchInput).toHaveValue('');

    await user.type(kgSearchInput, 'Weimar');
    const weimarPanel = screen.getByTestId('global-search-results');
    const lisztMatch = within(weimarPanel)
      .getAllByTestId('global-search-result-item')
      .find(
        (btn) =>
          btn.getAttribute('data-category') === 'composers' &&
          btn.getAttribute('data-item-id') === 'liszt',
      );
    expect(lisztMatch).toBeDefined();
    await user.click(lisztMatch!);

    expect(screen.getByTestId('pillar-tab-composers')).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByTestId('composer-detail-panel')).toHaveTextContent(
      'Liszt Ferenc',
    );

    // 3. Search "Merrick" and jump directly to Library item merrick-2011
    await user.click(screen.getByTestId('global-search-clear-btn'));
    await user.type(screen.getByTestId('global-search-input'), 'Merrick');
    const merrickPanel = screen.getByTestId('global-search-results');
    const merrickMatch = within(merrickPanel)
      .getAllByTestId('global-search-result-item')
      .find(
        (btn) =>
          btn.getAttribute('data-category') === 'library' &&
          btn.getAttribute('data-item-id') === 'merrick-2011',
      );
    expect(merrickMatch).toBeDefined();
    await user.click(merrickMatch!);

    expect(await screen.findByTestId('library-view')).toBeInTheDocument();
    expect(screen.getByTestId('nav-library')).toHaveAttribute(
      'aria-current',
      'page',
    );
    const merrickCard = screen
      .getAllByTestId('library-card')
      .find((card) => card.getAttribute('data-library-id') === 'merrick-2011');
    expect(merrickCard).toBeDefined();
    expect(merrickCard).toHaveAttribute('data-active', 'true');

    // 4. Reopen collapsible search on Library view, type non-matching query, and Escape closes the results panel
    await user.click(screen.getByTestId('global-search-toggle-btn'));
    await user.type(screen.getByTestId('global-search-input'), 'nincsilyen999');
    expect(screen.getByTestId('global-search-empty')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(
      screen.queryByTestId('global-search-results'),
    ).not.toBeInTheDocument();
  });

  it('4. Könyvtár nézet polcszűrése, helyi keresése és hitelesített DOI / Wikipédia / IMSLP külső linkjei', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-library'));
    expect(await screen.findByTestId('library-view')).toBeInTheDocument();
    expect(screen.getByTestId('library-source-notice')).toHaveTextContent(
      'Wikipédia-szócikkek és az IMSLP közkincs partitúrák',
    );

    // Wave 35-44: 24-card incremental initial render out of 635 total sources
    expect(screen.getAllByTestId('library-card')).toHaveLength(24);
    expect(screen.getByTestId('library-results-count')).toHaveTextContent(
      '635 / 635 forrás',
    );
    await user.click(screen.getByTestId('library-show-all-btn'));
    expect(screen.getAllByTestId('library-card')).toHaveLength(635);

    // Shelf: Szakfolyóirat-cikkek (124) with verified OA / DOAJ / MTO / ZGMTH / Studia Musicologica / MTA REAL / Pressto / DOI / EBSCO / WorldCat links
    await user.click(screen.getByTestId('library-shelf-filter-journals'));
    expect(screen.getAllByTestId('library-card')).toHaveLength(24);
    await user.click(screen.getByTestId('library-show-all-btn'));
    const journalCards = screen.getAllByTestId('library-card');
    expect(journalCards).toHaveLength(124);

    const peachCard = journalCards.find(
      (c) => c.getAttribute('data-library-id') === 'peach-2015',
    )!;
    expect(peachCard).toBeDefined();
    expect(peachCard).toHaveTextContent('Szakfolyóirat · Nyílt hozzáférés');
    const peachLinks = within(peachCard).getAllByTestId('library-external-link');
    expect(peachLinks).toHaveLength(2);
    expect(peachLinks[0]).toHaveAttribute(
      'href',
      'https://ojs.zrc-sazu.si/dmd/article/view/2099',
    );
    expect(peachLinks[1]).toHaveAttribute(
      'href',
      'https://doi.org/10.3986/dmd06.2.02',
    );

    const pakozdiCard = journalCards.find(
      (c) => c.getAttribute('data-library-id') === 'pakozdi-2013',
    )!;
    expect(pakozdiCard).toBeDefined();
    expect(
      within(pakozdiCard).getByTestId('library-external-link'),
    ).toHaveAttribute('href', 'https://real.mtak.hu/23890/');

    const mcadamsCard = journalCards.find(
      (c) => c.getAttribute('data-library-id') === 'mcadams-2022',
    )!;
    expect(
      within(mcadamsCard).getAllByTestId('library-external-link')[0],
    ).toHaveAttribute(
      'href',
      'https://www.mtosmt.org/issues/mto.22.28.3/mto.22.28.3.mcadams.php',
    );

    const weirCard = journalCards.find(
      (c) => c.getAttribute('data-library-id') === 'weir-2013',
    )!;
    expect(
      within(weirCard).getAllByTestId('library-external-link')[0],
    ).toHaveAttribute(
      'href',
      'https://research.ebsco.com/plink/caf22dee-a311-352b-a133-f9f4fce47229',
    );

    const jarvinenCard = journalCards.find(
      (c) => c.getAttribute('data-library-id') === 'jarvinen-2013',
    )!;
    expect(
      within(jarvinenCard).getAllByTestId('library-external-link')[0],
    ).toHaveAttribute(
      'href',
      'https://research.ebsco.com/plink/5a96e4d4-b17b-3baa-9482-7e571d79f0b0',
    );

    const prokschCard = journalCards.find(
      (c) => c.getAttribute('data-library-id') === 'proksch-2009',
    )!;
    expect(
      within(prokschCard).getByTestId('library-external-link'),
    ).toHaveAttribute('href', 'https://doi.org/10.1080/01411890902913131');

    const friedmanCard = journalCards.find(
      (c) => c.getAttribute('data-library-id') === 'friedman-2025',
    )!;
    expect(
      within(friedmanCard).getByTestId('library-external-link'),
    ).toHaveAttribute('href', 'https://doi.org/10.1093/ml/gcaf024');

    const solymosiCard = journalCards.find(
      (c) => c.getAttribute('data-library-id') === 'solymosi-tari-2015',
    )!;
    expect(
      within(solymosiCard).getAllByTestId('library-external-link')[0],
    ).toHaveAttribute(
      'href',
      'https://research.ebsco.com/plink/6b272287-068d-325f-9f53-d3fad506508e',
    );

    const reppCard = journalCards.find(
      (c) => c.getAttribute('data-library-id') === 'repp-1990',
    )!;
    const reppLink = within(reppCard).getByTestId('library-external-link');
    expect(reppLink).toHaveAttribute('href', 'https://doi.org/10.1121/1.399766');
    expect(reppLink).toHaveAttribute('target', '_blank');
    expect(reppLink).toHaveAttribute('rel', 'noopener noreferrer');

    const kovacsCard = journalCards.find(
      (c) => c.getAttribute('data-library-id') === 'kovacs-2013',
    )!;
    const kovacsLinks = within(kovacsCard).getAllByTestId('library-external-link');
    expect(kovacsLinks[0]).toHaveAttribute(
      'href',
      'https://real-j.mtak.hu/view/journal/Magyar_Zene.html',
    );

    // Shelf: Monográfiák (33, including 3 Open Music Theory open textbook chapters)
    await user.click(screen.getByTestId('library-shelf-filter-monographs'));
    await user.click(screen.getByTestId('library-show-all-btn'));
    const monographCards = screen.getAllByTestId('library-card');
    expect(monographCards).toHaveLength(33);
    const omtSonataCard = monographCards.find(
      (c) => c.getAttribute('data-library-id') === 'omt-sonata-theory',
    )!;
    expect(omtSonataCard).toBeDefined();
    expect(omtSonataCard).toHaveTextContent(
      'Nyílt tankönyv · Open Music Theory',
    );
    const omtSonataLinks = within(omtSonataCard).getAllByTestId(
      'library-external-link',
    );
    expect(omtSonataLinks).toHaveLength(5);
    expect(omtSonataLinks[0]).toHaveAttribute(
      'href',
      'https://openmusictheory.github.io/SonataTheory-intro.html',
    );
    expect(omtSonataLinks[3]).toHaveAttribute(
      'href',
      'https://openmusictheory.github.io/sonataThematicModules.html',
    );
    expect(omtSonataLinks[4]).toHaveAttribute(
      'href',
      'https://openmusictheory.github.io/sonataFramingModules.html',
    );

    // Shelf: Wikipédia EN/HU (287)
    await user.click(screen.getByTestId('library-shelf-filter-wikipedia'));
    await user.click(screen.getByTestId('library-show-all-btn'));
    const wikiCards = screen.getAllByTestId('library-card');
    expect(wikiCards).toHaveLength(287);

    const reinerWikiCard = wikiCards.find(
      (c) => c.getAttribute('data-library-id') === 'wiki-performer-fritz-reiner',
    )!;
    expect(reinerWikiCard).toBeDefined();
    const reinerWikiLinks = within(reinerWikiCard).getAllByTestId(
      'library-external-link',
    );
    expect(reinerWikiLinks).toHaveLength(2);
    expect(reinerWikiLinks[0]).toHaveAttribute(
      'href',
      'https://hu.wikipedia.org/wiki/Reiner_Frigyes',
    );
    expect(reinerWikiLinks[1]).toHaveAttribute(
      'href',
      'https://en.wikipedia.org/wiki/Fritz_Reiner',
    );

    const bartokWikiCard = wikiCards.find(
      (c) => c.getAttribute('data-library-id') === 'wiki-work-bartok-sz106',
    )!;
    const bartokWikiLinks = within(bartokWikiCard).getAllByTestId(
      'library-external-link',
    );
    expect(bartokWikiLinks).toHaveLength(2);
    expect(bartokWikiLinks[0]).toHaveAttribute(
      'href',
      'https://hu.wikipedia.org/wiki/Zene_h%C3%BAros_hangszerekre,_%C3%BCt%C5%91kre_%C3%A9s_cseleszt%C3%A1ra',
    );
    expect(bartokWikiLinks[1]).toHaveAttribute(
      'href',
      'https://en.wikipedia.org/wiki/Music_for_Strings,_Percussion_and_Celesta',
    );

    // Shelf: MEK OSZK (81 curated Hungarian verified sources)
    await user.click(screen.getByTestId('library-shelf-filter-mek'));
    await user.click(screen.getByTestId('library-show-all-btn'));
    const mekCards = screen.getAllByTestId('library-card');
    expect(mekCards).toHaveLength(81);
    const nadasdyMekCard = mekCards.find(
      (c) => c.getAttribute('data-library-id') === 'mek-nadasdy-olah-puccini',
    )!;
    expect(nadasdyMekCard).toBeDefined();
    expect(
      within(nadasdyMekCard).getAllByTestId('library-external-link')[0],
    ).toHaveAttribute(
      'href',
      'https://mek.oszk.hu/00300/00355/html/ABC10888/10906.htm',
    );

    // Shelf: Videótár és archívum (30 live-verified YouTube videos with inline 1-click embed)
    await user.click(screen.getByTestId('library-shelf-filter-videos'));
    await user.click(screen.getByTestId('library-show-all-btn'));
    const videoCards = screen.getAllByTestId('library-card');
    expect(videoCards).toHaveLength(30);
    const remenyhezCard = videoCards.find(
      (c) => c.getAttribute('data-library-id') === 'vid-remenyhez-verbunkos',
    )!;
    expect(remenyhezCard).toBeDefined();
    expect(
      within(remenyhezCard).getByTestId('library-external-link'),
    ).toHaveAttribute('href', 'https://www.youtube.com/watch?v=Fu1Qko4tl7c');

    const playInlineBtn = within(remenyhezCard).getByTestId(
      'library-video-play-btn',
    );
    expect(playInlineBtn).toHaveAttribute('aria-expanded', 'false');
    await user.click(playInlineBtn);
    expect(playInlineBtn).toHaveAttribute('aria-expanded', 'true');
    const inlineIframe = within(remenyhezCard).getByTestId(
      'library-video-iframe',
    );
    expect(inlineIframe).toHaveAttribute(
      'src',
      expect.stringContaining('https://www.youtube.com/embed/Fu1Qko4tl7c?'),
    );
    await user.click(playInlineBtn);
    expect(
      within(remenyhezCard).queryByTestId('library-video-iframe'),
    ).not.toBeInTheDocument();

    // Wave 26: Shelf 7: Adatbázisok és szakportálok (12 verified open-access & Hungarian portals) + collapsible search
    await user.click(screen.getByTestId('library-shelf-filter-portals'));
    const portalCards = screen.getAllByTestId('library-card');
    expect(portalCards).toHaveLength(12);
    const fszekCard = portalCards.find(
      (c) => c.getAttribute('data-library-id') === 'portal-fszek-zgy',
    )!;
    expect(fszekCard).toBeDefined();
    expect(within(fszekCard).getByTestId('portal-access-badge')).toHaveAttribute(
      'data-access',
      'library-card',
    );
    const doajCard = portalCards.find(
      (c) => c.getAttribute('data-library-id') === 'portal-doaj',
    )!;
    expect(within(doajCard).getByTestId('portal-access-badge')).toHaveAttribute(
      'data-access',
      'open-access',
    );

    const collapseBtn = screen.getByTestId('library-search-collapse-btn');
    await user.click(collapseBtn);
    expect(collapseBtn).toHaveAttribute('aria-expanded', 'false');
    await user.click(collapseBtn);
    expect(collapseBtn).toHaveAttribute('aria-expanded', 'true');

    // Shelf: IMSLP Partitúrák (61; EU copyright guard: ZERO IMSLP for Hans Zimmer, John Williams, Carl Orff, and Dmitri Shostakovich!)
    await user.click(screen.getByTestId('library-shelf-filter-scores'));
    await user.click(screen.getByTestId('library-show-all-btn'));
    const scoreCards = screen.getAllByTestId('library-card');
    expect(scoreCards).toHaveLength(68);
    expect(
      scoreCards.find(
        (c) => c.getAttribute('data-library-id') === 'imslp-zimmer-interstellar',
      ),
    ).toBeUndefined();
    // Mandatory permanent EU copyright IMSLP guard: living composer John Williams
    expect(
      scoreCards.find(
        (c) =>
          c.getAttribute('data-library-id') === 'imslp-williams-star-wars-suite',
      ),
    ).toBeUndefined();
    expect(
      IMSLP_SCORE_ITEMS.some(
        (item) =>
          item.id === 'imslp-williams-star-wars-suite' ||
          item.relatedComposerId === 'john-williams' ||
          item.relatedWorkIds.includes('williams-star-wars-suite'),
      ),
    ).toBe(false);
    expect(
      getWorkExternalSources('williams-star-wars-suite').some(
        (l) => l.kind === 'imslp',
      ),
    ).toBe(false);
    // Mandatory permanent EU copyright IMSLP guard: Carl Orff (d. 1982, protected in EU until 2053)
    expect(
      scoreCards.find(
        (c) => c.getAttribute('data-library-id') === 'imslp-orff-carmina-burana',
      ),
    ).toBeUndefined();
    expect(
      IMSLP_SCORE_ITEMS.some(
        (item) =>
          item.id === 'imslp-orff-carmina-burana' ||
          item.relatedWorkIds.includes('orff-carmina-burana'),
      ),
    ).toBe(false);
    expect(
      getWorkExternalSources('orff-carmina-burana').some(
        (l) => l.kind === 'imslp',
      ),
    ).toBe(false);
    // Mandatory permanent EU copyright IMSLP guard: Dmitri Shostakovich (d. 1975, protected in EU until 2046)
    expect(
      scoreCards.find(
        (c) => c.getAttribute('data-library-id') === 'imslp-shostakovich-sym5',
      ),
    ).toBeUndefined();
    expect(
      IMSLP_SCORE_ITEMS.some(
        (item) =>
          item.id === 'imslp-shostakovich-sym5' ||
          item.relatedComposerId === 'shostakovich' ||
          item.relatedWorkIds.includes('shostakovich-sym5'),
      ),
    ).toBe(false);
    expect(
      getWorkExternalSources('shostakovich-sym5').some(
        (l) => l.kind === 'imslp',
      ),
    ).toBe(false);
    expect(
      scoreCards.find(
        (c) => c.getAttribute('data-library-id') === 'imslp-mozart-ave-verum',
      ),
    ).toBeDefined();

    const bachScoreCard = scoreCards.find(
      (c) => c.getAttribute('data-library-id') === 'imslp-bach-bwv582',
    )!;
    const bachImslpLink = within(bachScoreCard).getByTestId(
      'library-external-link',
    );
    expect(bachImslpLink).toHaveAttribute(
      'href',
      'https://imslp.org/wiki/Passacaglia_in_C_minor,_BWV_582_(Bach,_Johann_Sebastian)',
    );
    expect(bachImslpLink).toHaveAttribute('target', '_blank');

    // Local search inside LibraryView
    const libSearch = screen.getByTestId('library-search-input');
    await user.type(libSearch, 'Mahler');
    expect(screen.getAllByTestId('library-card')).toHaveLength(1);
    expect(screen.getByTestId('library-card')).toHaveAttribute(
      'data-library-id',
      'imslp-mahler-sym5',
    );

    // Internal jump from IMSLP card directly to PlayerView
    const jumpWorkBtn = within(screen.getByTestId('library-card')).getByTestId(
      'library-work-jump-btn',
    );
    await user.click(jumpWorkBtn);
    expect(screen.getByTestId('player-view')).toHaveTextContent(
      'V. (cisz-moll) szimfónia',
    );
  });

  it('W12-01 regresszió: korábbi Könyvtár keresőszűrő után a GlobalSearchBar ugrása tiszta szűrővel mutatja a célkártyát', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    // 1. Open Library and filter by "Mahler"
    await user.click(screen.getByTestId('nav-library'));
    const libSearch = await screen.findByTestId('library-search-input');
    await user.type(libSearch, 'Mahler');
    expect(libSearch).toHaveValue('Mahler');
    expect(
      screen
        .getAllByTestId('library-card')
        .every((card) => card.getAttribute('data-library-id') !== 'merrick-2011'),
    ).toBe(true);

    // 2. Switch back to 1. Művek
    await user.click(screen.getByTestId('nav-catalog'));
    expect(screen.getByTestId('catalog-view')).toBeInTheDocument();

    // 3. Search "Merrick" in GlobalSearchBar and click merrick-2011
    await user.type(screen.getByTestId('global-search-input'), 'Merrick');
    const merrickItem = within(screen.getByTestId('global-search-results'))
      .getAllByTestId('global-search-result-item')
      .find(
        (btn) =>
          btn.getAttribute('data-category') === 'library' &&
          btn.getAttribute('data-item-id') === 'merrick-2011',
      );
    expect(merrickItem).toBeDefined();
    await user.click(merrickItem!);

    // 4. LibraryView opens with cleared search input and merrick-2011 card visible and active
    expect(screen.getByTestId('library-view')).toBeInTheDocument();
    expect(screen.getByTestId('library-search-input')).toHaveValue('');
    const merrickCard = screen
      .getAllByTestId('library-card')
      .find((card) => card.getAttribute('data-library-id') === 'merrick-2011');
    expect(merrickCard).toBeDefined();
    expect(merrickCard).toHaveAttribute('data-active', 'true');
  });

  it('Wave 16: a globális kereső megtalálja a műveket a Magyar vonatkozás (Nádasdy, Sümegi Eszter, Martonvásár, Eszterháza, Reményi) kulcsszavai alapján', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    const searchInput = screen.getByTestId('global-search-input');
    const checks: ReadonlyArray<{
      readonly query: string;
      readonly expectedWorkId: string;
    }> = [
      { query: 'Nádasdy', expectedWorkId: 'puccini-tosca' },
      { query: 'Sümegi Eszter', expectedWorkId: 'puccini-tosca' },
      { query: 'Martonvásár', expectedWorkId: 'beethoven-sym7' },
      { query: 'Eszterháza', expectedWorkId: 'haydn-sym94' },
      { query: 'Reményi', expectedWorkId: 'brahms-sym4' },
    ];

    for (const check of checks) {
      await user.clear(searchInput);
      await user.type(searchInput, check.query);
      const panel = screen.getByTestId('global-search-results');
      const match = within(panel)
        .getAllByTestId('global-search-result-item')
        .find(
          (btn) =>
            btn.getAttribute('data-category') === 'works' &&
            btn.getAttribute('data-item-id') === check.expectedWorkId,
        );
      expect(match).toBeDefined();
    }
  });

  it('Wave 22: Videótár, Hallgatóterem és Portrék beágyazott videója leállítja a háttérben futó fő lejátszót, Bach portréján pedig megjelenik a Hatáslánc gomb', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    // 1. Open Kodály: Galántai táncok in PlayerView and start manual playback
    const galantaCard = screen
      .getAllByTestId('work-card')
      .find((card) => card.getAttribute('data-work-id') === 'kodaly-galanta');
    expect(galantaCard).toBeDefined();
    await user.click(within(galantaCard!).getByTestId('work-card-open-btn'));

    const mainPlayToggle = screen.getByTestId('player-toggle-play-btn');
    await user.click(mainPlayToggle);
    expect(mainPlayToggle).toHaveTextContent('Szünet');

    // 2. Open Kézirat és források tab and launch inline video
    await user.click(screen.getByTestId('player-tab-sources'));
    const playerVideosSection = screen.getByTestId('player-related-videos');
    const playerVideoCards = within(playerVideosSection).getAllByTestId(
      'related-video-card',
    );
    expect(playerVideoCards).toHaveLength(5);

    const firstPlayBtn = within(playerVideoCards[0]!).getByTestId(
      'related-video-play-btn',
    );
    await user.click(firstPlayBtn);
    expect(
      within(playerVideoCards[0]!).getByTestId('related-video-iframe'),
    ).toBeInTheDocument();
    // Background main player automatically paused!
    expect(screen.getByTestId('player-toggle-play-btn')).toHaveTextContent(
      'Lejátszás',
    );

    // 3. Resume main player, navigate to Knowledge Graph -> Composers (Kodály) and play related video there
    await user.click(screen.getByTestId('player-toggle-play-btn'));
    expect(screen.getByTestId('player-toggle-play-btn')).toHaveTextContent(
      'Szünet',
    );

    await user.click(screen.getByTestId('nav-knowledge-graph'));
    expect(screen.getByTestId('composer-detail-panel')).toHaveTextContent(
      'Kodály Zoltán',
    );
    expect(screen.getByTestId('mini-player-dock')).toHaveTextContent(
      'Most szól',
    );
    const composerVideos = screen.getByTestId('composer-related-videos');
    const composerPlayBtns = within(composerVideos).getAllByTestId(
      'related-video-play-btn',
    );
    expect(composerPlayBtns).toHaveLength(5);
    await user.click(composerPlayBtns[0]!);
    expect(
      within(composerVideos).getByTestId('related-video-iframe'),
    ).toBeInTheDocument();
    // Mini-player dock should now reflect paused state
    expect(screen.getByTestId('mini-player-dock')).toHaveTextContent(
      'Szüneteltetve',
    );

    // 4. Resume via mini-player, jump to Library Videótár and verify inline play pauses background player too
    await user.click(screen.getByTestId('mini-player-toggle-btn'));
    expect(screen.getByTestId('mini-player-dock')).toHaveTextContent(
      'Most szól',
    );
    await user.click(
      within(composerVideos).getByTestId('related-videos-open-library-btn'),
    );
    expect(screen.getByTestId('library-view')).toBeInTheDocument();
    expect(screen.getAllByTestId('library-card')).toHaveLength(24);
    const firstLibVideoPlayBtn = screen.getAllByTestId(
      'library-video-play-btn',
    )[0]!;
    await user.click(firstLibVideoPlayBtn);
    expect(screen.getByTestId('library-video-iframe')).toBeInTheDocument();
    expect(screen.getByTestId('mini-player-dock')).toHaveTextContent(
      'Szüneteltetve',
    );

    // 5. Select Bach in ComposersPillar and verify 1-click jump button to lineage tab
    await user.click(screen.getByTestId('nav-knowledge-graph'));
    const bachRibbonBtn = screen
      .getAllByTestId('composer-card')
      .find((btn) => btn.getAttribute('data-composer-id') === 'bach');
    expect(bachRibbonBtn).toBeDefined();
    await user.click(bachRibbonBtn!);
    const bachLineageBtn = screen.getByTestId('composer-bach-lineage-btn');
    expect(bachLineageBtn).toBeInTheDocument();
    await user.click(bachLineageBtn);
    expect(screen.getByTestId('pillar-tab-lineage')).toHaveAttribute(
      'aria-selected',
      'true',
    );

    // 6. Wave 36: Select Stravinsky in ComposersPillar and verify 1-click jump button to 12th lineage thread
    await user.click(screen.getByTestId('pillar-tab-composers'));
    const stravinskyRibbonBtn = screen
      .getAllByTestId('composer-card')
      .find((btn) => btn.getAttribute('data-composer-id') === 'stravinsky');
    expect(stravinskyRibbonBtn).toBeDefined();
    await user.click(stravinskyRibbonBtn!);
    const stravinskyLineageBtn = screen.getByTestId(
      'composer-stravinsky-lineage-btn',
    );
    expect(stravinskyLineageBtn).toBeInTheDocument();
    await user.click(stravinskyLineageBtn);
    expect(screen.getByTestId('pillar-tab-lineage')).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByTestId('lineage-thread-detail')).toHaveAttribute(
      'data-thread-id',
      'lineage-rhythm-percussive-strings',
    );
  });

  it('Wave 29 WP29-C: LibraryVisualBanner polcváltáskor frissül, a könyvtári kártyák pedig hiteles borítót, portrét vagy SVG medaliont kapnak', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-library'));
    expect(screen.getByTestId('library-view')).toBeInTheDocument();

    // 1. Visual banner renders on "all" shelf with 3 curated miniatures
    const banner = screen.getByTestId('library-visual-banner');
    expect(banner).toHaveAttribute('data-shelf', 'all');
    expect(banner).toHaveTextContent('Múzeumi forráskatalógus');
    const allMiniatures = within(banner).getAllByTestId(
      'library-banner-miniature',
    );
    expect(allMiniatures).toHaveLength(3);
    expect(allMiniatures[0]!.querySelector('img')).toHaveAttribute(
      'src',
      './covers/beethoven-sym7.jpg',
    );

    // Every rendered library card has a [data-testid="library-card-visual"] slot
    const allCards = screen.getAllByTestId('library-card');
    expect(screen.getAllByTestId('library-card-visual')).toHaveLength(
      allCards.length,
    );

    // 2. Switch to "portals" shelf: banner updates and all 12 portal cards render bespoke inline SVG medallions
    await user.click(screen.getByTestId('library-shelf-filter-portals'));
    expect(screen.getByTestId('library-visual-banner')).toHaveAttribute(
      'data-shelf',
      'portals',
    );
    expect(screen.getByTestId('library-visual-banner')).toHaveTextContent(
      'Nyílt hozzáférésű szakportálok',
    );
    const portalCards = screen.getAllByTestId('library-card');
    expect(portalCards).toHaveLength(12);
    for (const card of portalCards) {
      const visual = within(card).getByTestId('library-card-visual');
      expect(visual).toHaveAttribute('data-visual-kind', 'medallion');
      expect(visual.querySelector('svg')).not.toBeNull();
    }

    // 3. Switch to "scores" shelf: banner updates to autograph miniatures and IMSLP cards render ./covers/ artwork
    await user.click(screen.getByTestId('library-shelf-filter-scores'));
    expect(screen.getByTestId('library-visual-banner')).toHaveAttribute(
      'data-shelf',
      'scores',
    );
    expect(screen.getByTestId('library-visual-banner')).toHaveTextContent(
      'Közkincs kottatár',
    );
    const bachScoreCard = screen
      .getAllByTestId('library-card')
      .find((c) => c.getAttribute('data-library-id') === 'imslp-bach-bwv582')!;
    const bachScoreVisual = within(bachScoreCard).getByTestId(
      'library-card-visual',
    );
    expect(bachScoreVisual).toHaveAttribute('data-visual-kind', 'artwork');
    expect(bachScoreVisual.querySelector('img')).toHaveAttribute(
      'src',
      './covers/bach-bwv582.jpg',
    );

    // 4. Switch to "monographs" shelf: Open Music Theory card renders textbook SVG medallion
    await user.click(screen.getByTestId('library-shelf-filter-monographs'));
    await user.click(screen.getByTestId('library-show-all-btn'));
    const omtCard = screen
      .getAllByTestId('library-card')
      .find((c) => c.getAttribute('data-library-id') === 'omt-sonata-theory')!;
    const omtVisual = within(omtCard).getByTestId('library-card-visual');
    expect(omtVisual).toHaveAttribute('data-visual-kind', 'medallion');
    expect(omtVisual.querySelector('svg')).toHaveAttribute(
      'data-medallion-kind',
      'textbook',
    );

    // 5. Switch to "wikipedia" shelf: banner displays composer portraits and biography cards render ./portraits/
    await user.click(screen.getByTestId('library-shelf-filter-wikipedia'));
    await user.click(screen.getByTestId('library-show-all-btn'));
    const wikiBanner = screen.getByTestId('library-visual-banner');
    expect(wikiBanner).toHaveAttribute('data-shelf', 'wikipedia');
    const wikiMiniatures = within(wikiBanner).getAllByTestId(
      'library-banner-miniature',
    );
    expect(wikiMiniatures[0]!.querySelector('img')).toHaveAttribute(
      'src',
      './portraits/bach.jpg',
    );

    const bachWikiCard = screen
      .getAllByTestId('library-card')
      .find((c) => c.getAttribute('data-library-id') === 'wiki-composer-bach')!;
    const bachWikiVisual = within(bachWikiCard).getByTestId(
      'library-card-visual',
    );
    expect(bachWikiVisual).toHaveAttribute('data-visual-kind', 'portrait');
    expect(bachWikiVisual.querySelector('img')).toHaveAttribute(
      'src',
      './portraits/bach.jpg',
    );

    const reinerWikiCard = screen
      .getAllByTestId('library-card')
      .find(
        (c) =>
          c.getAttribute('data-library-id') === 'wiki-performer-fritz-reiner',
      )!;
    const reinerWikiVisual = within(reinerWikiCard).getByTestId(
      'library-card-visual',
    );
    expect(reinerWikiVisual).toHaveAttribute('data-visual-kind', 'portrait');
    expect(reinerWikiVisual.querySelector('img')).toHaveAttribute(
      'src',
      './portraits/fritz-reiner.jpg',
    );

    // 6. Clicking a banner miniature navigates directly to that composer in KnowledgeGraph
    await user.click(wikiMiniatures[1]!);
    expect(screen.getByTestId('knowledge-graph-view')).toBeInTheDocument();
    expect(screen.getByTestId('composer-detail-panel')).toHaveTextContent(
      'Liszt Ferenc',
    );
  });
});
