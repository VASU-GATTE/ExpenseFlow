
export const notifyTransactionsUpdated = () => {
  window.dispatchEvent(
    new Event("transactionsUpdated")
  );
};
