#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, symbol_short, vec, Env, Symbol, Vec, Address, String};

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    PollInitialized,
    Question,
    Options,
    Votes(u32), // Map index to vote count
    Voters(Address),
}

#[contract]
pub struct PollContract;

#[contractimpl]
impl PollContract {
    /// Initialize the poll with a question and options.
    pub fn initialize(env: Env, question: String, options: Vec<String>) {
        if env.storage().instance().has(&DataKey::PollInitialized) {
            panic!("Poll already initialized");
        }

        env.storage().instance().set(&DataKey::PollInitialized, &true);
        env.storage().instance().set(&DataKey::Question, &question);
        env.storage().instance().set(&DataKey::Options, &options);

        // Initialize votes to 0 for each option
        for i in 0..options.len() {
            env.storage().instance().set(&DataKey::Votes(i), &0u32);
        }
    }

    /// Cast a vote for a specific option index.
    pub fn vote(env: Env, voter: Address, option_index: u32) {
        voter.require_auth();

        // Check if voter already voted
        if env.storage().instance().has(&DataKey::Voters(voter.clone())) {
            panic!("You have already voted!");
        }

        let options: Vec<String> = env.storage().instance().get(&DataKey::Options).unwrap();
        if option_index >= options.len() {
            panic!("Invalid option index");
        }

        // Increment vote count
        let mut current_votes: u32 = env.storage().instance().get(&DataKey::Votes(option_index)).unwrap_or(0);
        current_votes += 1;
        env.storage().instance().set(&DataKey::Votes(option_index), &current_votes);

        // Mark voter as having voted
        env.storage().instance().set(&DataKey::Voters(voter.clone()), &true);

        // Emit event
        env.events().publish(
            (symbol_short!("vote"), voter),
            option_index,
        );
    }

    /// Get current results of the poll.
    pub fn get_results(env: Env) -> Vec<u32> {
        let options: Vec<String> = env.storage().instance().get(&DataKey::Options).unwrap();
        let mut results = vec![&env];
        
        for i in 0..options.len() {
            let votes: u32 = env.storage().instance().get(&DataKey::Votes(i)).unwrap_or(0);
            results.push_back(votes);
        }

        results
    }

    /// Get the poll question and options.
    pub fn get_poll(env: Env) -> (String, Vec<String>) {
        let question: String = env.storage().instance().get(&DataKey::Question).unwrap();
        let options: Vec<String> = env.storage().instance().get(&DataKey::Options).unwrap();
        (question, options)
    }

    /// Check if an address has voted.
    pub fn has_voted(env: Env, voter: Address) -> bool {
        env.storage().instance().has(&DataKey::Voters(voter))
    }
}
