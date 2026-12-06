
  console.log(`DarkTape Live Feed (${data.totalActiveSignals || 0} recent signals):\n`);
  for (const sig of (data.signals || []).slice(0, 5)) {
    const mc = sig.marketCapUsd ? `$${Math.round(sig.marketCapUsd / 1000)}K` : 'N/A';
    console.log(
      `• $${sig.symbol} | ${sig.signalType} | MCap: ${mc} | Peak: ${sig.peakMultiplier || 1}x | ${sig.dexUrl}`
    );
  }
}

main().catch(console.error);
