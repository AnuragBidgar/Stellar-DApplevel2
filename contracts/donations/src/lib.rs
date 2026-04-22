#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, symbol_short, Env, Symbol, Address, String};

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    Goal,
    Current,
    Backers,
    Initialized,
}

#[contract]
pub struct DonationsContract;

#[contractimpl]
impl DonationsContract {
    pub fn initialize(env: Env, goal: u64) {
        if env.storage().instance().has(&DataKey::Initialized) {
            panic!("Already initialized");
        }
        env.storage().instance().set(&DataKey::Goal, &goal);
        env.storage().instance().set(&DataKey::Current, &0u64);
        env.storage().instance().set(&DataKey::Backers, &0u32);
        env.storage().instance().set(&DataKey::Initialized, &true);
    }

    pub fn donate(env: Env, user: Address, amount: u64) -> u64 {
        user.require_auth();

        let mut current: u64 = env.storage().instance().get(&DataKey::Current).unwrap_or(0);
        let mut backers: u32 = env.storage().instance().get(&DataKey::Backers).unwrap_or(0);

        current += amount;
        backers += 1;

        env.storage().instance().set(&DataKey::Current, &current);
        env.storage().instance().set(&DataKey::Backers, &backers);

        // Emit donation event
        env.events().publish(
            (symbol_short!("fund"), user),
            amount,
        );

        current
    }

    pub fn get_stats(env: Env) -> (u64, u64, u32) {
        let goal: u64 = env.storage().instance().get(&DataKey::Goal).unwrap_or(0);
        let current: u64 = env.storage().instance().get(&DataKey::Current).unwrap_or(0);
        let backers: u32 = env.storage().instance().get(&DataKey::Backers).unwrap_or(0);
        (goal, current, backers)
    }
}
