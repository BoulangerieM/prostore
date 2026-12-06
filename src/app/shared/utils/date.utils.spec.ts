import firebase from 'firebase/compat/app';
import 'firebase/compat/firestore';
import { ClosingDay } from '@models/closingDay';
import { DateUtils } from './date.utils';

describe('DateUtils.IsItOpenToday', () => {
  it('opens the two exceptional Mondays in December 2026', () => {
    expect(DateUtils.IsItOpenToday(new Date(2026, 11, 21), [])).toBeTrue();
    expect(DateUtils.IsItOpenToday(new Date(2026, 11, 28), [])).toBeTrue();
  });

  it('keeps other Mondays closed and other weekdays open', () => {
    expect(DateUtils.IsItOpenToday(new Date(2026, 11, 14), [])).toBeFalse();
    expect(DateUtils.IsItOpenToday(new Date(2027, 11, 27), [])).toBeFalse();
    expect(DateUtils.IsItOpenToday(new Date(2026, 11, 22), [])).toBeTrue();
  });

  it('keeps exceptional Mondays closed when a closure covers them', () => {
    const closures: ClosingDay[] = [
      {
        rangeId: 'holiday',
        startingDate: firebase.firestore.Timestamp.fromDate(
          new Date(2026, 11, 20)
        ),
        endingDate: firebase.firestore.Timestamp.fromDate(
          new Date(2026, 11, 28)
        ),
      },
    ];
    expect(
      DateUtils.IsItOpenToday(new Date(2026, 11, 21), closures)
    ).toBeFalse();
    expect(
      DateUtils.IsItOpenToday(new Date(2026, 11, 28), closures)
    ).toBeFalse();
  });
});
