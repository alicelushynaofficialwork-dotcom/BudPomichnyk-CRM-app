import { WorkObject } from '../types';

export const objectBalance = (object: WorkObject) => Math.max(object.orderSum - object.prepayment, 0);

export const objectProfit = (object: WorkObject) => object.orderSum - object.materialCosts;

export const paymentProgress = (object: WorkObject) => {
  if (object.orderSum <= 0) return 0;
  return Math.min(100, Math.round((object.prepayment / object.orderSum) * 100));
};

export const totals = (objects: WorkObject[]) => {
  const active = objects.filter((object) => object.status !== 'Завершено');
  return {
    activeOrders: active.reduce((sum, object) => sum + object.orderSum, 0),
    balance: active.reduce((sum, object) => sum + objectBalance(object), 0),
    costs: active.reduce((sum, object) => sum + object.materialCosts, 0),
    activeCount: active.length
  };
};
