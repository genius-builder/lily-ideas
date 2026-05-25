# Q7 Practice: Retry + Resolution - 2026-05-05

**Participants:** Lily + Bill
**Topic:** Timed practice for Q7 (API Call with Retry), understanding the question before coding
**Started:** 2026-05-05 14:04 Tuesday

## Promises
<!-- Updated as promises emerge from conversation -->

---

## Round 1: Understanding Q7
**Lily:** I am working on Q7 now. Without telling me the answer, can you help me understand this question?

**Bill:** Q7 has four parts, from simple to complex:

You get a complete `Agent` class (don't modify) and an `_unreliable_api()` that fails 60% of the time. You write a `tools.py` file.

**Part 1: `fetch_products(category)`** - Wrap the unreliable API with retry. Max 5 attempts, exponential backoff (base delay 0.5s). If all 5 fail, return an error message string, don't raise an exception.

**Part 2: `resolve_product(product_id)`** - Look up a product from `PRODUCT_DB`. Some products have `fallback_ids`, you need to resolve those too and include stock status. Handle missing products gracefully.

**Part 3: Tool schemas** - Write Claude tool schemas for both functions (name, description, input_schema with properties and required).

**Part 4: Wire into Agent** - Pass functions and schemas to the Agent class. `main.py` already shows how.

From test cases, the key things being checked: retry loop correctness, graceful degradation after exhausting retries, fallback resolution data structure (`{"product": {...}, "fallbacks": [...]}`), and correct schema format.

## Round 2: What does "wrap" mean?
**Lily:** What does it mean to wrap the function from data.py? I don't know how to wrap it. Can you explain without telling me the answer?

**Bill:** "Wrapping" means your `fetch_products` calls `_unreliable_api` inside it, but adds extra behavior around the call. Without retry, you'd just call `_unreliable_api(category)` once and return the result. But it fails 60% of the time.

So you add protection around it: if it throws `APIError`, catch it, wait, try again. If it fails again, wait longer, try again.

The structure to think about:
- How many times to try? (5)
- How long to wait after each failure? (exponential backoff: 0.5s, 1s, 2s, 4s...)
- If it succeeds? (return the result)
- If all 5 fail? (return error message string, don't raise exception)

Key: `try/except` catching `APIError`.

## Round 3: First attempt review
**Lily:** Does this make sense?
```python
def fetch_products(category: str, max_retries=5, base_delay=0.5)-> dict:
    for attempt in range(max_retries):
        try:
            return _unreliable_api(category)
        except RateLimitError:
            delay = base_delay * (2 ** attempt)
            time.sleep(delay)
    raise Exception("Max retries exceeded")
```

**Bill:** Structure is correct. For loop + try/except + exponential backoff, core logic is right. Three things to fix:
1. Wrong exception type: catching `RateLimitError` but `data.py` raises `APIError`
2. End behavior: `raise Exception` will crash the test. test_fetch_products_exhausts_retries does `result = fetch_products(...)` then checks `"error" in result.lower()`. Need to return, not raise.
3. Return type: `-> dict` but tests do `json.loads(result)`, which expects a string input.

## Round 4: Second attempt
**Lily:**
```python
def fetch_products(category: str, max_retries=5, base_delay=0.5)-> str:
    for attempt in range(max_retries):
        try:
            return _unreliable_api(category)
        except APIError:
            delay = base_delay * (2 ** attempt)
            time.sleep(delay)
            return "error: 503 Service Unavailable"
```

**Bill:** Almost. But where is the `return "error..."` now? Inside the `except` block, meaning it returns on the first failure and never retries. Think about when the error return should happen: after every failure, or only after all 5 attempts are used up?

## Round 5: Third attempt - error return placement fixed
**Lily:** It should be after 5 retries.
```python
def fetch_products(category: str, max_retries=5, base_delay=0.5)-> str:
    for attempt in range(max_retries):
        try:
            return _unreliable_api(category)
        except APIError:
            delay = base_delay * (2 ** attempt)
            time.sleep(delay)
    return "error: 503 Service Unavailable"
```

**Bill:** Correct. Error return is outside the for loop now, only reached after all 5 attempts fail. One more detail: `_unreliable_api` returns a dict on success, but the function signature is `-> str` and tests do `json.loads(result)`. The success path also needs to return a string, not a dict.

## Round 6: fetch_products complete
**Lily:**
```python
def fetch_products(category: str, max_retries=5, base_delay=0.5)-> str:
    for attempt in range(max_retries):
        try:
            success_result = _unreliable_api(category)
            return json.dumps(success_result)
        except APIError:
            delay = base_delay * (2 ** attempt)
            time.sleep(delay)
    return "error: 503 Service Unavailable"
```

**Bill:** `fetch_products` is done. `json.dumps` converts dict to string so tests can `json.loads` it back. Next up: `resolve_product(product_id)`. Look at `PRODUCT_DB` and the `_unreliable_api` return structure, think about where fallback_ids come from.

## Round 7: Understanding resolve_product
**Lily:** I understand looking up a product from PRODUCT_DB, we check if the product_id key exists. But I don't understand how to resolve fallback IDs. Does that mean fallback_ids will be used in the agent somewhere? Like `def resolve_product(product_id: str, fallback_ids: list[str])`?

**Bill:** fallback_ids is not a parameter to your function. They're in the API return data: `{"id": "p1", "fallback_ids": ["p1-v2", "p1-v3"]}`. Meaning "p1's alternatives are p1-v2 and p1-v3."

The test expects: `resolve_product("p1")` returns `{"product": p1 info, "fallbacks": [p1-v2 info, p1-v3 info]}` with in_stock included.

Function signature should only have `product_id`. Where fallback_ids come from is the thing to figure out.

## Round 8: resolve_product - wrong approach
**Lily:** Does this make sense? Use fetch_products to get the fallback_ids?
```python
def resolve_product(product_id: str, category: str)->str:
    fallback_ids = [fallback_ids for fallback_ids in fetch_products(category)["product"]]
    if product_id not in PRODUCT_DB:
        fallback_ids.append(product_id)
```

**Bill:** Direction is off. Two issues:
1. `resolve_product` shouldn't call `fetch_products`. Tests show it only takes `product_id`, no category.
2. Key data mismatch: `PRODUCT_DB` has price/in_stock but NO fallback_ids. `_unreliable_api` has fallback_ids but NO price/in_stock. resolve_product needs fallback_ids but PRODUCT_DB doesn't have them. In this exercise, the fallback mapping is known fixed data.

## Round 9: Hint for fallback resolution
**Lily:** I don't know, give some hints.

**Bill:** The API data shows a fixed mapping: p1→[p1-v2, p1-v3], p2→[p2-alt], p3→[]. This never changes. Since PRODUCT_DB doesn't have it and you can't call the API from resolve_product (signature only has product_id), you can hardcode this mapping as a dict in your code. Then for each fallback_id, look up its details from PRODUCT_DB.

## Round 10: Show me the structure
**Lily:** Can you show me?

**Bill:** Structure, but you fill in the implementation:
```python
API_FALLBACKS = {
    "p1": ["p1-v2", "p1-v3"],
    "p2": ["p2-alt"],
    "p3": [],
}

def resolve_product(product_id: str) -> str:
    # 1. PRODUCT_DB query for product
    # 2. Not found -> error message
    # 3. Get fallback_ids list
    # 4. For each fallback_id, query PRODUCT_DB for details
    # 5. Return json.dumps({"product": ..., "fallbacks": [...]})
```
Each step uses things you already know: `PRODUCT_DB.get()`, list comprehension, `json.dumps`.

## Round 11: First resolve_product attempt
**Lily:**
```python
API_FALLBACKs = {
    "p1": ["p1-v2", "p1-v3"],
    "p2": ["p2-alt"],
    "p3": []
}
def resolve_product(product_id: str)->str:
    product_data_list = []
    for api_id in API_FALLBACKs:
        if product_id == api_id:
            fall_backs = API_FALLBACKs[product_id]
            product_data = [{product_id: PRODUCT_DB[fall_back_id]} for fall_back_id in fall_backs]
            product_data_list.append(product_data)
```

**Bill:** Direction right, but test expects specific structure:
1. Don't need to loop API_FALLBACKS. Just `API_FALLBACKS.get(product_id, [])`.
2. Must return product's own info too. Test checks `data["product"]["id"] == "p1"`.
3. Fallbacks structure: should be `[PRODUCT_DB["p1-v2"], PRODUCT_DB["p1-v3"]]`, not `[{product_id: ...}]`. Test does `data["fallbacks"][0]["id"]`.
4. Handle not-found case: return error message if product_id not in PRODUCT_DB.

## Round 12: Second resolve_product attempt
**Lily:**
```python
def resolve_product(product_id: str)->str:
    product_data = []
    if product_id in API_FALLBACKs:
        fall_backs = API_FALLBACKs[product_id]
        product_data = [{product_id: PRODUCT_DB[fall_back_id]} for fall_back_id in fall_backs]
        return product_data
```

**Bill:** Two issues remain:
1. Product's own info not returned. Test expects `{"product": {...}, "fallbacks": [...]}` with both keys. Need `PRODUCT_DB[product_id]` as the product.
2. Fallbacks structure still wrong: `[{product_id: PRODUCT_DB[fb]}]` should just be `[PRODUCT_DB[fb]]`. Each fallback element is the PRODUCT_DB dict directly.
Final shape: `{"product": PRODUCT_DB[product_id], "fallbacks": [PRODUCT_DB[fb] for each fb]}`. Plus `json.dumps()` and not-found handling.

## Round 13: Third resolve_product attempt
**Lily:**
```python
def resolve_product(product_id: str)->str:
    product_data = []
    if product_id in API_FALLBACKs:
        fall_backs = API_FALLBACKs[product_id]
        product_data = [{product_id: PRODUCT_DB[fall_back_id]} for fall_back_id in fall_backs]
    return {
        "product": PRODUCT_DB[product_id],
        "fallback": product_data
    }
```

**Bill:** Close! Three fixes:
1. Key name: test checks `data["fallbacks"]` (plural), you wrote `"fallback"` (singular).
2. product_data still wrapped: `[{product_id: PRODUCT_DB[fb]}]` should be `[PRODUCT_DB[fb]]`. Test does `data["fallbacks"][0]["id"]`.
3. Missing `json.dumps()` on return value, and no not-found handling for unknown product_id.

## Round 14: Clarifying multiple fallbacks
**Lily:** For "p1": ["p1-v2", "p1-v3"], p1 has multiple fallbacks, we need to get multiple PRODUCT_DB[fb] here right?

**Bill:** Yes. `API_FALLBACKS["p1"]` is `["p1-v2", "p1-v3"]`, so you look up both `PRODUCT_DB["p1-v2"]` and `PRODUCT_DB["p1-v3"]`. Your list comprehension was right, just remove the extra wrapping: `[PRODUCT_DB[fb] for fb in fall_backs]` instead of `[{product_id: PRODUCT_DB[fb]} for fb in fall_backs]`.

## Round 15: Fourth resolve_product attempt
**Lily:**
```python
def resolve_product(product_id: str)->str:
    product_data = []
    if product_id in API_FALLBACKs:
        fall_backs = API_FALLBACKs[product_id]
    return json.dumps({
        "product": PRODUCT_DB[product_id],
        "fallbacks": [PRODUCT_DB[fb] for fb in fall_backs]
    })
```

**Bill:** Close! Two issues:
1. `fall_backs` undefined if product_id not in API_FALLBACKs. Use `API_FALLBACKs.get(product_id, [])` instead of the if block.
2. Still no not-found handling. `PRODUCT_DB[product_id]` will KeyError on unknown ids. Check first, return error message if not found.

## Round 16: Not-found handling necessary?
**Lily:**
```python
def resolve_product(product_id: str)->str:
    product_data = []
    if product_id in API_FALLBACKs:
        fall_backs = API_FALLBACKs.get(product_id, [])
    return json.dumps({
        "product": PRODUCT_DB.get(product_id, None),
        "fallbacks": [PRODUCT_DB[fb] for fb in fall_backs]
    })
```
Is not-found handling necessary? API_FALLBACKs was made from PRODUCT_DB.

**Bill:** test_resolve_product_not_found passes `"nonexistent"`, not in PRODUCT_DB or API_FALLBACKs. Test expects a string containing "not found" or "error", not `{"product": null}`. Need an early return at the top: if product_id not in PRODUCT_DB, return error message string immediately.

## Round 17: Not-found logic reversed
**Lily:**
```python
if PRODUCT_DB.get(product_id, None):
    return "nonexistent"
else:
    return json.dumps({...})
```

**Bill:** Logic is backwards. Currently: product IS in DB → returns "nonexistent", product NOT in DB → runs normal logic with None. Flip it. Also error message should be descriptive like `"error: Product {product_id} not found"`, test checks `"not found" in result.lower()`.

## Round 18: Not-found fixed
**Lily:**
```python
def resolve_product(product_id: str)->str:
    product_data = []
    if product_id in API_FALLBACKs:
        fall_backs = API_FALLBACKs.get(product_id, [])
    if PRODUCT_DB.get(product_id, None) is None:
        return f"error: product {product_id} not found"
    else:
        return json.dumps({
            "product": PRODUCT_DB.get(product_id, None),
            "fallbacks": [PRODUCT_DB[fb] for fb in fall_backs]
        })
```

**Bill:** Logic correct now! One remaining issue: if product_id not in API_FALLBACKs, the if block doesn't execute and `fall_backs` is undefined. Simplify: remove the if block entirely, just use `fall_backs = API_FALLBACKs.get(product_id, [])`. One line, returns empty list if not found. Also `product_data = []` is unused, can delete.

## Round 19: resolve_product complete
**Lily:**
```python
def resolve_product(product_id: str)->str:    
    fall_backs = API_FALLBACKs.get(product_id, [])
    if PRODUCT_DB.get(product_id, None) is None:
        return f"error: product {product_id} not found"
    else:
        return json.dumps({
            "product": PRODUCT_DB.get(product_id, None),
            "fallbacks": [PRODUCT_DB[fb] for fb in fall_backs]
        })
```

**Bill:** resolve_product done. Next: Part 3, write tool schemas. Need a `tool_schemas` list, each with `name`, `description`, `input_schema` (containing `type`, `properties`, `required`).

## Round 20: CodeSignal timed out, restart tool_schemas
**Lily:** Could you repeat the question for tool_schema again, CodeSignal timed out.

**Bill:** Part 3: write `tool_schemas`, a list of 2 schema dicts. Test checks: length == 2, each has `name`, `description`, `input_schema`, and `input_schema` has `required`. Two tools: `fetch_products` (input: category string) and `resolve_product` (input: product_id string).

## Round 21: First tool_schemas attempt
**Lily:**
```python
tool_schema = [
    {"name": "fetch_product", "description": "...",
     "input_schema": {"type": object, "properties": {"type": "string", "description": "..."}, "required": ["category"]}},
    {"name": "resolve_product", "description": "...",
     "input_schema": {"type": object, "properties": {"type": "string", "description": "..."}, "required": ["product_id"]}}
]
```

**Bill:** Structure right! Four fixes:
1. Variable name: `tool_schema` → `tool_schemas` (plural), test imports `tool_schemas`.
2. First tool name: `"fetch_product"` → `"fetch_products"` (with s).
3. Properties structure: needs to be `{"category": {"type": "string", "description": "..."}}`, not `{"type": "string", "description": "..."}`. Key is the parameter name.
4. `"type": object` → `"type": "object"` (string, needs quotes).

## Round 22: tool_schemas complete
**Lily:**
```python
tool_schemas = [
    {"name": "fetch_products", "description": "get the product data from database",
     "input_schema": {"type": "object",
         "properties": {"category": {"type": "string", "description": "product category"}},
         "required": ["category"]}},
    {"name": "resolve_product", "description": "resolve product fallback",
     "input_schema": {"type": "object",
         "properties": {"product_id": {"type": "string", "description": "product id"}},
         "required": ["product_id"]}}
]
```

**Bill:** tool_schemas done. All three parts complete. Part 4 (wiring into Agent) is already shown in main.py: pass `tools={"fetch_products": fetch_products, "resolve_product": resolve_product}` and `tool_schemas=tool_schemas`. Q7 finished.

## Round 23: How to wire together
**Lily:** Can you show me main again? How to wire them together?

**Bill:** Two parameters to Agent:
- `tools`: dict mapping function name (string) → function. Agent's `call_tool` uses `self.tools[tool_name](**tool_input)`.
- `tool_schemas`: your list, passed to Claude API so it knows which tools are available.
```python
agent = Agent(
    name="product_agent",
    system_prompt="...",
    tools={"fetch_products": fetch_products, "resolve_product": resolve_product},
    tool_schemas=tool_schemas,
)
```

## Round 24: Reflection
**Lily:** I ran out of time doing it first time. I wasn't sure how to wire everything together, but after you showed it to me, I have a better understanding. Now I know how to write a tool schema and construct a product agent:
1. Call the agent class with name, system prompt, tools, and tool schemas.
2. Create a message from user side with role and prompt.
3. Trigger agent.run() with messages passed.
You get the user-facing answer.

**Bill:** Correct, that's the complete wiring flow. The place you'd lose most time in the interview is the fallback_ids data source question. Next time, check data structures first before writing code.

## Round 25: What is _ in Python
**Lily:** What is `_` in `_, answer = agent.run(messages)`?

**Bill:** `agent.run()` returns two things (agent.py line 101): `return messages, "".join(...)`. First is the full messages history, second is the final text answer. `_` is Python convention for "I don't need this value." So `_, answer` = throw away messages history, keep only the final answer.
