"""Offline psql boundary reproduction; no database or service is started."""
import importlib.util,pathlib,unittest
from types import SimpleNamespace
from unittest.mock import patch
spec=importlib.util.spec_from_file_location('sqlclient',pathlib.Path(__file__).with_name('sql-client.py'));m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class RefusalRegression(unittest.TestCase):
 def refusal(self,state,message):
  def psql(args,**kwargs):
   # psql sqlstate mode suppresses message, exactly as in hosted run 47185967452.
   verbose='VERBOSITY=verbose' in args
   return SimpleNamespace(returncode=1,stdout='',stderr='ERROR:  '+state+(': '+message if verbose else '')+'\n'+('LOCATION:  '+('int4div, int.c:1' if state=='22012' else 'exec_stmt_raise, pl_exec.c:1')+'\n' if verbose else ''))
  with patch.object(m.subprocess,'run',side_effect=psql):
   with self.assertRaises(ValueError)as e:m._query({'postgres':{'port':55432}},'postgres','SELECT 1')
  self.assertNotIn('private-detail',str(e.exception));return str(e.exception)
 def test_held_apply(self):self.assertEqual(self.refusal('P0001','UNAPPLIED_ADOPTION1528_APPLY: no activation authority'),'Disposable PostgreSQL UNAPPLIED SQLSTATE P0001')
 def test_held_reverse(self):self.assertEqual(self.refusal('P0001','UNAPPLIED_ADOPTION1528_REVERSE: no activation authority'),'Disposable PostgreSQL UNAPPLIED SQLSTATE P0001')
 def test_metadata(self):self.assertEqual(self.refusal('P0001','EXACT_METADATA_PRECONDITION_MISMATCH'),'Disposable PostgreSQL EXACT_METADATA SQLSTATE P0001')
 def test_division(self):self.assertEqual(self.refusal('22012','division by zero'),'Disposable PostgreSQL DIVISION_BY_ZERO SQLSTATE 22012')
 def test_wrong_state(self):self.assertEqual(self.refusal('42501','UNAPPLIED_ADOPTION1528_APPLY: private-detail'),'Disposable PostgreSQL QUERY_REFUSED SQLSTATE 42501')
 def test_generic_p0001(self):self.assertEqual(self.refusal('P0001','unrelated private-detail UNAPPLIED'),'Disposable PostgreSQL QUERY_REFUSED SQLSTATE P0001')
 def test_wrong_marker(self):self.assertEqual(self.refusal('P0001','UNAPPLIED_unrelated private-detail'),'Disposable PostgreSQL QUERY_REFUSED SQLSTATE P0001')
 def test_context_spoof(self):self.assertEqual(self.refusal('P0001','other\nCONTEXT: UNAPPLIED_ADOPTION1528_APPLY: private-detail'),'Disposable PostgreSQL QUERY_REFUSED')
if __name__=='__main__':unittest.main()
