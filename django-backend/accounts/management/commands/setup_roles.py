from django.contrib.auth.models import Group
from django.core.management.base import BaseCommand

ROLES = ["Admin", "Reader"]


class Command(BaseCommand):
    help = "Crée les groupes Admin et Reader (et, plus tard, leurs permissions)."

    def handle(self, *args, **options):
        for name in ROLES:
            group, created = Group.objects.get_or_create(name=name)
            self.stdout.write(f"{'Créé' if created else 'Existe déjà'} : {name}")