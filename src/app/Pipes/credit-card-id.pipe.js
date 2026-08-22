 function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } } function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }

@Pipe({
    name: 'creditCardId'
})
export class CreditCardIdPipe  {

    transform(CardId) {
        if (!CardId || CardId.length < 16) return null;
        // Assuming 16-digit credit card number, mask all but last 4 digits
        if (CardId.length === 16) {
            return _nullishCoalesce(_optionalChain([CardId, 'access', _ => _.match, 'call', _2 => _2(/.{1,4}/g), 'optionalAccess', _3 => _3.join, 'call', _4 => _4('-')]), () => ( CardId));
        }
        return null;
    }

}
