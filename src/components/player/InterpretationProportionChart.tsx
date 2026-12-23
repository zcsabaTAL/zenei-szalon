import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  ChevronDown,
  ChevronUp,
  Gauge,
  Table2,
} from 'lucide-react';
import { buildInterpretationComparison } from '../../services/interpretationAnalytics';
import type { ResolvedRecording } from '../../services/structureSync';
import type { MusicalWork } from '../../types/musicology';
import { formatTime } from '../../utils/formatTime';

export interface InterpretationProportionChartProps {
  readonly work: MusicalWork;
  readonly recordings: readonly ResolvedRecording[];
  readonly activeRecordingId: string;
  readonly activeSectionId: string | null;
  readonly onJumpToRecordingSection: (
    recordingId: string,
    sectionId: string,
  ) => void;
}

const INLINE_ORDER_MIN_WIDTH_PCT = 6;

export function InterpretationProportionChart({
  work,
  recordings,
  activeRecordingId,
  activeSectionId,
  onJumpToRecordingSection,
}: InterpretationProportionChartProps) {
  const [isTableOpen, setIsTableOpen] = useState(false);

  useEffect(() => {
    setIsTableOpen(false);
  }, [work.id]);

  const comparison = useMemo(
    () => buildInterpretationComparison(work, recordings),
    [work, recordings],
  );

  if (recordings.length < 2 || comparison.rows.length < 2) {
    return null;
  }

  const fallbackSectionId = work.formalSections[0]?.id ?? '';
  const hasAnyOpeningOffset = comparison.rows.some(
    (row) => row.openingOffsetSec > 0,
  );

  return (
    <section
      data-testid="interpretation-proportion-chart"
      className="proportion-chart"
      aria-labelledby="proportion-chart-heading"
    >
      <header className="proportion-chart__header">
        <div className="proportion-chart__heading-group">
          <span className="salon-kicker">Interpretációs boncasztal</span>
          <h4 id="proportion-chart-heading" className="proportion-chart__title">
            <BarChart3 size={18} aria-hidden="true" />
            <span>Tempó- és aránytérkép</span>
          </h4>
          <p className="proportion-chart__subtitle">
            A sávok hossza arányos az előadások időtartamával. Kattints bármely
            tételsávra az azonnali ugráshoz!
          </p>
        </div>

        {comparison.totalSpreadSec > 0 && (
          <div className="proportion-chart__spread-pill tabular-nums">
            <Gauge size={15} aria-hidden="true" />
            <span>
              Teljes eltérés: +
              {formatTime(comparison.totalSpreadSec, { padMinutes: true })} (+
              {comparison.totalSpreadPct}%)
            </span>
          </div>
        )}
      </header>

      <div className="proportion-chart__rows">
        {comparison.rows.map((row) => {
          const isActiveRecording = row.recordingId === activeRecordingId;
          const singleSegment = row.segments[0];
          const singleSectionId =
            singleSegment?.sectionId ?? fallbackSectionId;
          const singleBarWidthPct =
            row.openingOffsetSec > 0 && singleSegment
              ? singleSegment.widthPct
              : row.totalWidthPct;

          return (
            <div
              key={row.recordingId}
              data-testid="proportion-recording-row"
              data-recording-id={row.recordingId}
              data-active={isActiveRecording ? 'true' : 'false'}
              className={`proportion-chart__row${
                isActiveRecording ? ' proportion-chart__row--active' : ''
              }`}
            >
              <div className="proportion-chart__row-meta">
                <div className="proportion-chart__row-identity">
                  <span className="proportion-chart__performer">
                    {row.shortName}
                  </span>
                  <span className="proportion-chart__year tabular-nums">
                    {row.recordingYear}
                  </span>
                  {isActiveRecording && (
                    <span className="proportion-chart__active-badge">
                      Jelenleg szól
                    </span>
                  )}
                </div>
                <span className="proportion-chart__duration tabular-nums">
                  {formatTime(row.totalDurationSec, { padMinutes: true })}
                </span>
              </div>

              <div
                className="proportion-chart__track"
                role="group"
                aria-label={`${row.shortLabel} időarányos sávja`}
              >
                {row.openingOffsetSec > 0 && (
                  <span
                    data-testid="proportion-opening-offset"
                    className="proportion-chart__offset"
                    style={{ width: `${row.openingOffsetWidthPct}%` }}
                    title={`Nyitó taps / hangolás: ${formatTime(row.openingOffsetSec, { padMinutes: true })}`}
                    aria-label={`Nyitó taps vagy hangolás: ${formatTime(row.openingOffsetSec, { padMinutes: true })}`}
                  />
                )}

                {comparison.isMultiSection ? (
                  row.segments.map((segment, segIndex) => {
                    const isActiveSection =
                      activeSectionId !== null &&
                      segment.sectionId === activeSectionId;
                    const durationFormatted = formatTime(segment.durationSec, {
                      padMinutes: true,
                    });
                    const startFormatted = formatTime(segment.startSec, {
                      padMinutes: true,
                    });

                    return (
                      <button
                        key={segment.sectionId}
                        type="button"
                        data-testid="proportion-segment"
                        data-recording-id={row.recordingId}
                        data-section-id={segment.sectionId}
                        data-active-section={isActiveSection ? 'true' : 'false'}
                        className={`proportion-chart__segment proportion-chart__segment--seg-${segIndex % 4}${
                          isActiveSection
                            ? ' proportion-chart__segment--active-section'
                            : ''
                        }`}
                        style={{ width: `${segment.widthPct}%` }}
                        aria-label={`${row.shortLabel}: ${segment.sectionTitle}, időtartam ${durationFormatted}, indulás ${startFormatted}`}
                        title={`${row.shortLabel} · ${segment.sectionTitle} (${durationFormatted}, indulás: ${startFormatted})`}
                        onClick={() =>
                          onJumpToRecordingSection(
                            row.recordingId,
                            segment.sectionId,
                          )
                        }
                      >
                        {segment.widthPct >= INLINE_ORDER_MIN_WIDTH_PCT && (
                          <span className="proportion-chart__seg-label tabular-nums">
                            {segment.order}
                          </span>
                        )}
                      </button>
                    );
                  })
                ) : (
                  <button
                    type="button"
                    data-testid="proportion-segment"
                    data-recording-id={row.recordingId}
                    data-section-id={singleSectionId}
                    data-active-section={
                      activeSectionId !== null &&
                      singleSectionId === activeSectionId
                        ? 'true'
                        : 'false'
                    }
                    className={`proportion-chart__segment proportion-chart__segment--single proportion-chart__segment--seg-0${
                      isActiveRecording
                        ? ' proportion-chart__segment--active-section'
                        : ''
                    }`}
                    style={{ width: `${singleBarWidthPct}%` }}
                    aria-label={`${row.shortLabel}: ${work.shortTitle}, teljes időtartam ${formatTime(row.totalDurationSec, { padMinutes: true })}`}
                    title={`${row.shortLabel} · teljes időtartam: ${formatTime(row.totalDurationSec, { padMinutes: true })}`}
                    onClick={() =>
                      onJumpToRecordingSection(row.recordingId, singleSectionId)
                    }
                  >
                    <span className="proportion-chart__seg-label tabular-nums">
                      {formatTime(row.totalDurationSec, { padMinutes: true })}
                    </span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {hasAnyOpeningOffset && (
        <p className="proportion-chart__offset-legend">
          <span
            className="proportion-chart__offset-swatch"
            aria-hidden="true"
          />
          <span>
            Szaggatott bevezető sáv: nyitó koncerttermi taps vagy hangolás az
            első hang előtt.
          </span>
        </p>
      )}

      {comparison.isMultiSection && comparison.topDivergences.length > 0 && (
        <div
          data-testid="proportion-divergences"
          className="proportion-chart__divergences"
        >
          <div className="proportion-chart__divergences-header">
            <span className="proportion-chart__divergences-label">
              Legnagyobb tempóeltérések
            </span>
            <span className="proportion-chart__divergences-hint">
              1 kattintással ugorj a gyorsabb vagy lassabb olvasatra!
            </span>
          </div>

          <div className="proportion-chart__divergences-grid">
            {comparison.topDivergences.map((div) => (
              <article
                key={div.sectionId}
                data-testid="proportion-divergence-card"
                data-section-id={div.sectionId}
                className="proportion-chart__divergence-card"
              >
                <div className="proportion-chart__divergence-top">
                  <strong className="proportion-chart__divergence-section">
                    {div.sectionTitle}
                  </strong>
                  <span className="proportion-chart__divergence-delta tabular-nums">
                    +{div.diffPct}% (+
                    {formatTime(div.diffSec, { padMinutes: true })})
                  </span>
                </div>

                <div className="proportion-chart__divergence-actions">
                  <button
                    type="button"
                    data-testid="proportion-divergence-fast-btn"
                    className="proportion-chart__jump-btn proportion-chart__jump-btn--fast"
                    onClick={() =>
                      onJumpToRecordingSection(
                        div.fastest.recordingId,
                        div.sectionId,
                      )
                    }
                  >
                    <span className="proportion-chart__jump-tag">Gyorsabb</span>
                    <span className="proportion-chart__jump-name">
                      {div.fastest.shortLabel}
                    </span>
                    <span className="proportion-chart__jump-time tabular-nums">
                      ({formatTime(div.fastest.durationSec, { padMinutes: true })}
                      )
                    </span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    data-testid="proportion-divergence-slow-btn"
                    className="proportion-chart__jump-btn proportion-chart__jump-btn--slow"
                    onClick={() =>
                      onJumpToRecordingSection(
                        div.slowest.recordingId,
                        div.sectionId,
                      )
                    }
                  >
                    <span className="proportion-chart__jump-tag">Lassabb</span>
                    <span className="proportion-chart__jump-name">
                      {div.slowest.shortLabel}
                    </span>
                    <span className="proportion-chart__jump-time tabular-nums">
                      ({formatTime(div.slowest.durationSec, { padMinutes: true })}
                      )
                    </span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {!comparison.isMultiSection &&
        comparison.fastestRecording &&
        comparison.slowestRecording &&
        comparison.totalSpreadSec > 0 && (
          <div
            data-testid="proportion-divergences"
            className="proportion-chart__single-summary"
          >
            <div className="proportion-chart__single-summary-text tabular-nums">
              <strong>Teljes időeltérés:</strong> +
              {formatTime(comparison.totalSpreadSec, { padMinutes: true })} (+
              {comparison.totalSpreadPct}%) a leggyorsabb és a legtágasabb
              felvétel között.
            </div>
            <div className="proportion-chart__single-summary-actions">
              <button
                type="button"
                data-testid="proportion-divergence-fast-btn"
                className="proportion-chart__jump-btn proportion-chart__jump-btn--fast"
                onClick={() =>
                  onJumpToRecordingSection(
                    comparison.fastestRecording!.recordingId,
                    fallbackSectionId,
                  )
                }
              >
                <span className="proportion-chart__jump-tag">Gyorsabb</span>
                <span className="proportion-chart__jump-name">
                  {comparison.fastestRecording.shortLabel}
                </span>
                <span className="proportion-chart__jump-time tabular-nums">
                  (
                  {formatTime(comparison.fastestRecording.totalDurationSec, {
                    padMinutes: true,
                  })}
                  )
                </span>
                <ArrowRight size={13} aria-hidden="true" />
              </button>
              <button
                type="button"
                data-testid="proportion-divergence-slow-btn"
                className="proportion-chart__jump-btn proportion-chart__jump-btn--slow"
                onClick={() =>
                  onJumpToRecordingSection(
                    comparison.slowestRecording!.recordingId,
                    fallbackSectionId,
                  )
                }
              >
                <span className="proportion-chart__jump-tag">Lassabb</span>
                <span className="proportion-chart__jump-name">
                  {comparison.slowestRecording.shortLabel}
                </span>
                <span className="proportion-chart__jump-time tabular-nums">
                  (
                  {formatTime(comparison.slowestRecording.totalDurationSec, {
                    padMinutes: true,
                  })}
                  )
                </span>
                <ArrowRight size={13} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

      {comparison.isMultiSection && comparison.sectionRows.length > 0 && (
        <div className="proportion-chart__table-section">
          <button
            type="button"
            data-testid="proportion-table-toggle"
            className="salon-btn proportion-chart__table-toggle"
            aria-expanded={isTableOpen}
            aria-controls="proportion-chart-table-panel"
            onClick={() => setIsTableOpen((prev) => !prev)}
          >
            <Table2 size={16} aria-hidden="true" />
            <span>Számszerű tételbontás (mm:ss)</span>
            {isTableOpen ? (
              <ChevronUp size={16} aria-hidden="true" />
            ) : (
              <ChevronDown size={16} aria-hidden="true" />
            )}
          </button>

          {isTableOpen && (
            <div
              id="proportion-chart-table-panel"
              className="proportion-chart__table-wrap"
            >
              <table
                data-testid="proportion-table"
                className="proportion-chart__table"
              >
                <thead>
                  <tr>
                    <th scope="col">Tétel / szakasz</th>
                    {comparison.rows.map((row) => (
                      <th
                        key={row.recordingId}
                        scope="col"
                        className="proportion-chart__th-num"
                      >
                        {row.shortLabel}
                      </th>
                    ))}
                    <th scope="col" className="proportion-chart__th-num">
                      Eltérés
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.sectionRows.map((sectionRow) => {
                    const isRowActiveSection =
                      activeSectionId !== null &&
                      sectionRow.sectionId === activeSectionId;

                    return (
                      <tr
                        key={sectionRow.sectionId}
                        className={
                          isRowActiveSection
                            ? 'proportion-chart__tr--active'
                            : undefined
                        }
                      >
                        <th scope="row" className="proportion-chart__td-title">
                          <span className="proportion-chart__td-order tabular-nums">
                            {sectionRow.order}.
                          </span>
                          <span>{sectionRow.sectionTitle}</span>
                        </th>

                        {sectionRow.entries.map((entry, entryIdx) => {
                          const recId =
                            comparison.rows[entryIdx]?.recordingId ??
                            String(entryIdx);
                          if (!entry) {
                            return (
                              <td
                                key={recId}
                                className="proportion-chart__td-num"
                              >
                                -
                              </td>
                            );
                          }

                          const isFastestCell =
                            sectionRow.diffSec > 0 &&
                            sectionRow.fastest?.recordingId ===
                              entry.recordingId;
                          const isSlowestCell =
                            sectionRow.diffSec > 0 &&
                            sectionRow.slowest?.recordingId ===
                              entry.recordingId;

                          return (
                            <td
                              key={entry.recordingId}
                              className="proportion-chart__td-num"
                            >
                              <button
                                type="button"
                                data-testid="proportion-table-cell-btn"
                                data-recording-id={entry.recordingId}
                                data-section-id={sectionRow.sectionId}
                                className={`proportion-chart__cell-btn tabular-nums${
                                  isFastestCell
                                    ? ' proportion-chart__cell-btn--fast'
                                    : isSlowestCell
                                      ? ' proportion-chart__cell-btn--slow'
                                      : ''
                                }`}
                                title={`Ugrás ide: ${entry.shortLabel} · ${sectionRow.sectionTitle} (${formatTime(entry.startSec, { padMinutes: true })})`}
                                onClick={() =>
                                  onJumpToRecordingSection(
                                    entry.recordingId,
                                    sectionRow.sectionId,
                                  )
                                }
                              >
                                {formatTime(entry.durationSec, {
                                  padMinutes: true,
                                })}
                              </button>
                            </td>
                          );
                        })}

                        <td className="proportion-chart__td-diff tabular-nums">
                          {sectionRow.diffSec > 0
                            ? `+${formatTime(sectionRow.diffSec, { padMinutes: true })} / +${sectionRow.diffPct}%`
                            : '00:00 / 0%'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
