from rest_framework.response import Response
from rest_framework.views import APIView


class MeView(APIView):
    """Renvoie l'utilisateur identifié par le jeton JWT."""

    def get(self, request):
        user = request.user
        return Response(
            {
                "id": user.id,
                "username": user.username,
                "groups": list(user.groups.values_list("name", flat=True)),
            }
        )