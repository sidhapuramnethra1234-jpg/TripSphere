const assert = require('assert');

// Mock function to simulate reservation creation with edge case checks
function bookRoom(roomInventory, existingReservations, newBooking) {
    // Check if room inventory is available
    if (roomInventory <= 0) {
        return { success: false, error: 'Stale inventory: No rooms available' };
    }

    // Check for overlapping dates
    for (let res of existingReservations) {
        if (
            newBooking.startDate < res.endDate &&
            newBooking.endDate > res.startDate
        ) {
            return { success: false, error: 'Overlapping dates: Room already booked' };
        }
    }

    // Check for expired holds
    if (newBooking.isExpired) {
        return { success: false, error: 'Hold expired: Cannot process reservation' };
    }

    return { success: true, message: 'Reservation confirmed successfully' };
}

// Simple automated unit test cases
function runTests() {
    console.log('Running Reservation System Tests...');

    // Test 1: Successful Booking
    let result1 = bookRoom(5, [], { startDate: '2026-12-10', endDate: '2026-12-15', isExpired: false });
    assert.strictEqual(result1.success, true);
    console.log('Test 1 Passed: Successful Booking');

    // Test 2: Overlapping Dates Failure
    let existing = [{ startDate: '2026-12-10', endDate: '2026-12-15' }];
    let result2 = bookRoom(5, existing, { startDate: '2026-12-12', endDate: '2026-12-18', isExpired: false });
    assert.strictEqual(result2.success, false);
    console.log('Test 2 Passed: Overlapping Dates Handled');

    // Test 3: Expired Hold Failure
    let result3 = bookRoom(5, [], { startDate: '2026-12-20', endDate: '2026-12-22', isExpired: true });
    assert.strictEqual(result3.success, false);
    console.log('Test 3 Passed: Expired Hold Handled');

    console.log('All Assessment 12 Reservation Tests Passed Successfully!');
}

runTests();