var SUPABASE_URL = 'https://pocpfmzwybulxadirddl.supabase.co';
var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBvY3BmbXp3eWJ1bHhhZGlyZGRsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUyNTE3NjUsImV4cCI6MjA4MDgyNzc2NX0.9zcYNkPFTXWelahlOnSftzyCEHw-4vA5Bsl4ZGpHG28';

var supaRest = {
  _headers: {
    'apikey': SUPABASE_ANON_KEY,
    'Authorization': 'Bearer ' + SUPABASE_ANON_KEY,
    'Content-Type': 'application/json',
    'Prefer': 'return=representation'
  },

  get: function(table, params) {
    var url = SUPABASE_URL + '/rest/v1/' + table;
    if (params) {
      var qs = Object.keys(params).map(function(k) {
        return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]);
      }).join('&');
      url += '?' + qs;
    }
    return fetch(url, { headers: this._headers }).then(function(r) {
      if (!r.ok) throw new Error('Supabase GET ' + table + ' failed: ' + r.status);
      return r.json();
    });
  },

  upsert: function(table, data) {
    var url = SUPABASE_URL + '/rest/v1/' + table;
    var headers = Object.assign({}, this._headers);
    headers['Prefer'] = 'resolution=merge-duplicates,return=representation';
    return fetch(url, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify(Array.isArray(data) ? data : [data])
    }).then(function(r) {
      if (!r.ok) throw new Error('Supabase UPSERT ' + table + ' failed: ' + r.status);
      return r.json();
    });
  },

  patch: function(table, match, data) {
    var url = SUPABASE_URL + '/rest/v1/' + table;
    var qs = Object.keys(match).map(function(k) {
      return encodeURIComponent(k) + '=eq.' + encodeURIComponent(match[k]);
    }).join('&');
    url += '?' + qs;
    return fetch(url, {
      method: 'PATCH',
      headers: this._headers,
      body: JSON.stringify(data)
    }).then(function(r) {
      if (!r.ok) throw new Error('Supabase PATCH ' + table + ' failed: ' + r.status);
      return r.json();
    });
  }
};
