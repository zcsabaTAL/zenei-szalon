import { describe, expect, it } from 'vitest';
import {
  normalizeGlobalSearchText,
  searchSalonGlobal,
} from '../globalSearch';

describe('Wave 6: globalSearch ékezetfüggetlen többkategóriás kereső', () => {
  it('normalizálja az ékezeteket és kisbetűsít', () => {
    expect(normalizeGlobalSearchText('  Fúga és Fríg  ')).toBe('fuga es frig');
    expect(normalizeGlobalSearchText('Bartók Béla')).toBe('bartok bela');
  });

  it('2 karakternél rövidebb vagy üres keresésre nem ad találatot', () => {
    expect(searchSalonGlobal('').totalCount).toBe(0);
    expect(searchSalonGlobal('   ').totalCount).toBe(0);
    expect(searchSalonGlobal('a').totalCount).toBe(0);
  });

  it('ékezet nélkül is több kategóriában megtalálja a "fuga" kulcsszót', () => {
    const res = searchSalonGlobal('fuga');
    expect(res.totalCount).toBeGreaterThan(0);

    const categories = res.groups.map((g) => g.category);
    expect(categories).toContain('works');
    expect(categories).toContain('concepts');
    expect(categories).toContain('library');

    const conceptIds =
      res.groups
        .find((g) => g.category === 'concepts')
        ?.items.map((item) => item.targetId) ?? [];
    expect(conceptIds).toContain('node-fugue-architecture');
    expect(conceptIds).toContain('node-double-fugue-permutation');
  });

  it('megtalálja a "celesta" kulcsszót a művek, fogalmak és Könyvtár források között', () => {
    const res = searchSalonGlobal('celesta');
    const workIds =
      res.groups
        .find((g) => g.category === 'works')
        ?.items.map((i) => i.targetId) ?? [];
    const libraryIds =
      res.groups
        .find((g) => g.category === 'library')
        ?.items.map((i) => i.targetId) ?? [];

    expect(workIds).toContain('bartok-sz106');
    expect(libraryIds).toContain('kovacs-2013');
  });

  it('megtalálja a "Merrick" szerzőt a Könyvtárban (szakfolyóirat-cikk)', () => {
    const res = searchSalonGlobal('Merrick');
    const libraryItems =
      res.groups.find((g) => g.category === 'library')?.items ?? [];
    expect(libraryItems.some((item) => item.targetId === 'merrick-2011')).toBe(
      true,
    );
  });

  it('ékezettel ("fríg") megtalálja Brahms IV. szimfóniáját és az új modális hangsorok fogalmat', () => {
    const res = searchSalonGlobal('fríg');
    const workIds =
      res.groups
        .find((g) => g.category === 'works')
        ?.items.map((i) => i.targetId) ?? [];
    const conceptIds =
      res.groups
        .find((g) => g.category === 'concepts')
        ?.items.map((i) => i.targetId) ?? [];

    expect(workIds).toContain('brahms-sym4');
    expect(conceptIds).toContain('node-modal-scales-phrygian-acoustic');
  });

  it('megtalálja a "Weimar" helyszínt zeneszerzőknél (Bach, Liszt), előadóknál (Arrau) és forrásoknál (Walker 1989)', () => {
    const res = searchSalonGlobal('Weimar');
    const composerIds =
      res.groups
        .find((g) => g.category === 'composers')
        ?.items.map((i) => i.targetId) ?? [];
    const performerIds =
      res.groups
        .find((g) => g.category === 'performers')
        ?.items.map((i) => i.targetId) ?? [];
    const libraryIds =
      res.groups
        .find((g) => g.category === 'library')
        ?.items.map((i) => i.targetId) ?? [];

    expect(composerIds).toContain('bach');
    expect(composerIds).toContain('liszt');
    expect(performerIds).toContain('claudio-arrau');
    expect(libraryIds).toContain('walker-1989');
  });

  it('megtalálja a Wave 12 új szakfolyóirat-forrásait (Eugen Jochum, d\'Indy, Solymosi Tari)', () => {
    const jochumRes = searchSalonGlobal('Jochum');
    const jochumLibraryIds =
      jochumRes.groups
        .find((g) => g.category === 'library')
        ?.items.map((i) => i.targetId) ?? [];
    const jochumWorkIds =
      jochumRes.groups
        .find((g) => g.category === 'works')
        ?.items.map((i) => i.targetId) ?? [];
    expect(jochumLibraryIds).toContain('hodgson-2020');
    expect(jochumWorkIds).toContain('haydn-sym94');

    const dindyRes = searchSalonGlobal("d'Indy");
    const dindyLibraryIds =
      dindyRes.groups
        .find((g) => g.category === 'library')
        ?.items.map((i) => i.targetId) ?? [];
    expect(dindyLibraryIds).toContain('proksch-2009');

    const solymosiRes = searchSalonGlobal('Solymosi Tari');
    const solymosiLibraryIds =
      solymosiRes.groups
        .find((g) => g.category === 'library')
        ?.items.map((i) => i.targetId) ?? [];
    expect(solymosiLibraryIds).toContain('solymosi-tari-2015');
  });

  it('Wave 14: megtalálja Stravinsky, Solti, Goldberg és Ravel (társszerzői szimmetriával!) kifejezéseit', () => {
    const ravelRes = searchSalonGlobal('Ravel');
    const ravelWorkIds =
      ravelRes.groups
        .find((g) => g.category === 'works')
        ?.items.map((i) => i.targetId) ?? [];
    const ravelComposerIds =
      ravelRes.groups
        .find((g) => g.category === 'composers')
        ?.items.map((i) => i.targetId) ?? [];
    expect(ravelWorkIds).toContain('mussorgsky-pictures');
    expect(ravelComposerIds).toContain('ravel');

    const stravRes = searchSalonGlobal('Stravinsky');
    expect(
      stravRes.groups
        .find((g) => g.category === 'works')
        ?.items.map((i) => i.targetId),
    ).toContain('stravinsky-sacre');
    expect(
      stravRes.groups
        .find((g) => g.category === 'composers')
        ?.items.map((i) => i.targetId),
    ).toContain('stravinsky');

    const soltiRes = searchSalonGlobal('Solti');
    expect(
      soltiRes.groups
        .find((g) => g.category === 'performers')
        ?.items.map((i) => i.targetId),
    ).toContain('solti');

    const goldbergRes = searchSalonGlobal('Goldberg');
    expect(
      goldbergRes.groups
        .find((g) => g.category === 'works')
        ?.items.map((i) => i.targetId),
    ).toContain('bach-bwv988');
    expect(
      goldbergRes.groups
        .find((g) => g.category === 'concepts')
        ?.items.map((i) => i.targetId),
    ).toContain('node-goldberg-canon-architecture');
  });

  it('Wave 15: megtalálja McAdams, Nizsinszkij, oktatónia és Quodlibet kifejezéseit a Könyvtárban, fogalmakban és művekben', () => {
    const mcadamsRes = searchSalonGlobal('McAdams');
    expect(
      mcadamsRes.groups
        .find((g) => g.category === 'library')
        ?.items.map((i) => i.targetId),
    ).toContain('mcadams-2022');
    expect(
      mcadamsRes.groups
        .find((g) => g.category === 'concepts')
        ?.items.map((i) => i.targetId),
    ).toContain('node-timbral-blend-stratification');

    const nijinskyRes = searchSalonGlobal('Nizsinszkij');
    expect(
      nijinskyRes.groups
        .find((g) => g.category === 'library')
        ?.items.map((i) => i.targetId),
    ).toContain('jarvinen-2013');
    expect(
      nijinskyRes.groups
        .find((g) => g.category === 'works')
        ?.items.map((i) => i.targetId),
    ).toContain('stravinsky-sacre');

    const octatonicRes = searchSalonGlobal('oktatónia');
    expect(
      octatonicRes.groups
        .find((g) => g.category === 'concepts')
        ?.items.map((i) => i.targetId),
    ).toContain('node-octatonic-polytonality');

    const quodlibetRes = searchSalonGlobal('Quodlibet');
    expect(
      quodlibetRes.groups
        .find((g) => g.category === 'concepts')
        ?.items.map((i) => i.targetId),
    ).toContain('node-canon-quodlibet-french-overture');
    expect(
      quodlibetRes.groups
        .find((g) => g.category === 'works')
        ?.items.map((i) => i.targetId),
    ).toContain('bach-bwv988');
  });

  it('Wave 18: megtalálja Vaughan Williams, Mozart Ave verum corpus és Max Richter Recomposed kifejezéseit', () => {
    const larkRes = searchSalonGlobal('Pacsirta');
    expect(
      larkRes.groups
        .find((g) => g.category === 'works')
        ?.items.map((i) => i.targetId),
    ).toContain('vaughan-williams-lark');

    const mozartRes = searchSalonGlobal('Ave verum');
    expect(
      mozartRes.groups
        .find((g) => g.category === 'works')
        ?.items.map((i) => i.targetId),
    ).toContain('mozart-ave-verum');
    expect(
      mozartRes.groups
        .find((g) => g.category === 'library')
        ?.items.map((i) => i.targetId),
    ).toContain('imslp-mozart-ave-verum');

    const richterRes = searchSalonGlobal('Recomposed');
    expect(
      richterRes.groups
        .find((g) => g.category === 'works')
        ?.items.map((i) => i.targetId),
    ).toContain('richter-recomposed');
    expect(
      richterRes.groups
        .find((g) => g.category === 'concepts')
        ?.items.map((i) => i.targetId),
    ).toContain('node-postminimalism-recomposition');
  });

  it('Wave 22: megtalálja a kapcsolódó YouTube videókat a Videótár és archívum polcon (Reményhez+, Kodály Mindenkié, Eszmélet)', () => {
    const remenyhezRes = searchSalonGlobal('Reményhez+');
    const remenyhezLib =
      remenyhezRes.groups.find((g) => g.category === 'library')?.items ?? [];
    const remenyhezItem = remenyhezLib.find(
      (i) => i.targetId === 'vid-remenyhez-verbunkos',
    );
    expect(remenyhezItem).toBeDefined();
    expect(remenyhezItem?.libraryShelf).toBe('videos');
    expect(remenyhezItem?.badge).toBe('Videótár és archívum');

    const mindenkieRes = searchSalonGlobal('Kodály Mindenkié');
    const mindenkieLib =
      mindenkieRes.groups.find((g) => g.category === 'library')?.items ?? [];
    const mindenkieItem = mindenkieLib.find(
      (i) => i.targetId === 'vid-kodaly-mindenkie',
    );
    expect(mindenkieItem).toBeDefined();
    expect(mindenkieItem?.libraryShelf).toBe('videos');

    const eszmeletRes = searchSalonGlobal('Eszmélet');
    const eszmeletLib =
      eszmeletRes.groups.find((g) => g.category === 'library')?.items ?? [];
    expect(eszmeletLib.some((i) => i.targetId === 'vid-liszt-eszmelet')).toBe(
      true,
    );
  });

  it('nem létező kifejezésre 0 találatot ad vissza', () => {
    const res = searchSalonGlobal('nemletezokifejezes999');
    expect(res.totalCount).toBe(0);
    expect(res.groups).toHaveLength(0);
  });
});
