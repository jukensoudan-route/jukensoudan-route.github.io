/** Q&A isolated Stripe gateway: fail-closed durable-grant confirmation.
 * The GAS v8 signed gateway currently returns only ok/environment/granted flags.
 * That is INSUFFICIENT. This contract deliberately rejects the old shape until
 * 03 provides a receipt derived from validated Payments J/K/M journal evidence.
 * No current Users remaining balance is accepted as proof of a past grant.
 */
export function assertDurableTestGrant(data, {eventId, sessionId, paymentIntentId}) {
  if (!data || data.ok !== true || data.environment !== 'ISOLATED_TEST' ||
      data.type !== 'stripeTestGrantConfirmation' ||
      data.eventId !== eventId || data.sessionId !== sessionId ||
      data.paymentIntentId !== paymentIntentId ||
      data.durableEvidenceVerified !== true ||
      data.requiresReview !== false || data.paymentStatus !== 'paid') {
    throw new Error('gas_grant_not_confirmed');
  }
  const granted = data.granted === true && data.alreadyGranted === false;
  const already = data.granted === false && data.alreadyGranted === true;
  // A signed and environment-bound receipt must indicate exactly one result.
  if ((!granted && !already) ||
      !Number.isSafeInteger(data.remainingCount) || data.remainingCount < 0 ||
      data.livePayment !== false || data.lineSent !== false ||
      data.aiApiInvoked !== false) {
    throw new Error('gas_grant_not_confirmed');
  }
  return Object.freeze({granted, alreadyGranted:already});
}
