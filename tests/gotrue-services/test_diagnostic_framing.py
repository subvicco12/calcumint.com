"""Offline adversarial stderr framing; not PostgreSQL acceptance evidence."""
import unittest,importlib.util,pathlib
from unittest.mock import patch
from types import SimpleNamespace
s=importlib.util.spec_from_file_location('sqlclient',pathlib.Path(__file__).with_name('sql-client.py'));m=importlib.util.module_from_spec(s);s.loader.exec_module(m)
HELD='ERROR:  P0001: UNAPPLIED_ADOPTION1528_APPLY: no activation authority\nCONTEXT:  PL/pgSQL function inline_code_block line 1 at RAISE\nLOCATION:  exec_stmt_raise, pl_exec.c:3911\n'
OTHER='ERROR:  P0001: unrelated private-detail\nLOCATION:  exec_stmt_raise, pl_exec.c:3911\n'
class FramingTests(unittest.TestCase):
 def error(self,text):
  with patch.object(m.subprocess,'run',return_value=SimpleNamespace(returncode=1,stdout='',stderr=text)):
   with self.assertRaises(ValueError)as e:m._query({'postgres':{'port':55432}},'postgres','SELECT 1')
  self.assertNotIn('private-detail',str(e.exception));return str(e.exception)
 def test_unambiguous(self):self.assertEqual(self.error(HELD),'Disposable PostgreSQL UNAPPLIED SQLSTATE P0001')
 def test_earlier_misleading_error(self):self.assertEqual(self.error('NOTICE:  diagnostic text\n'+HELD+OTHER),'Disposable PostgreSQL QUERY_REFUSED')
 def test_duplicate(self):self.assertEqual(self.error(HELD+HELD),'Disposable PostgreSQL QUERY_REFUSED')
 def test_conflict(self):self.assertEqual(self.error(HELD+OTHER),'Disposable PostgreSQL QUERY_REFUSED')
 def test_reordered(self):self.assertEqual(self.error('\n'.join(reversed(HELD.splitlines()))+'\n'),'Disposable PostgreSQL QUERY_REFUSED')
 def test_injected_context(self):self.assertEqual(self.error(HELD.replace('CONTEXT:','ERROR:  P0001: private-detail\nCONTEXT:')),'Disposable PostgreSQL QUERY_REFUSED')
 def test_missing_location(self):self.assertEqual(self.error(HELD.split('LOCATION:')[0]),'Disposable PostgreSQL QUERY_REFUSED')
 def test_tail(self):self.assertEqual(self.error(HELD+'private-detail\n'),'Disposable PostgreSQL QUERY_REFUSED')
 def test_wrong_location(self):self.assertEqual(self.error(HELD.replace('exec_stmt_raise','other_routine')),'Disposable PostgreSQL QUERY_REFUSED SQLSTATE P0001')
 def test_marker_only(self):self.assertEqual(self.error('ERROR: P0001: UNAPPLIED_ADOPTION1528_APPLY: no activation authority\n'),'Disposable PostgreSQL QUERY_REFUSED')
if __name__=='__main__':unittest.main()
