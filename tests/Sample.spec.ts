import { test, expect } from '@playwright/test';

test('My First Test',function(){
   expect(12).toBe(12)
   expect("Saritha Chilakalapudi").toContain("Saritha")
   expect(true).toBeTruthy()
   expect("Saritha Chilakalapudi".includes("Chilakalapudi")).toBeTruthy()
}
)